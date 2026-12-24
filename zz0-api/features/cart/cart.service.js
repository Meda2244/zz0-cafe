const AppError = require("../../utils/AppError");
const Cart = require("./cart.model");
const menuService = require("../menu/menu.service");

class cartService {
  static #allowFields (obj,...fields){
   const newObj = {}
   fields.forEach(f => newObj[f] = obj[f]) 
   return newObj
   }

  // the same cup with the same size and extras is one line, another size is another line
  static #lineKey (itemId,size,extras){
    return [itemId,size || "regular",[...(extras || [])].sort().join("+")].join("-")
  }

  // the size and the extras change the price, the menu keeps what each one adds
  static #priceOf (item,size,extras){
    const chosenSize = item.sizes.find(one => one.id === size)
    const chosenExtras = item.extras.filter(one => (extras || []).includes(one.id))
    return item.price + (chosenSize ? chosenSize.extra : 0) + chosenExtras.reduce((sum,one) => sum + one.extra,0)
  }

  static #withTotals (cart){
    const plain = cart.toObject()
    const count = (plain.items || []).reduce((sum,line) => sum + line.qty,0)
    const subtotal = (plain.items || []).reduce((sum,line) => sum + line.price * line.qty,0)
    return {...plain,count,subtotal,total : subtotal}
  }

  static async #findOrStart (deviceId){
    let cart = await Cart.findOne({deviceId})
    if(!cart) cart = await Cart.create({deviceId,items : []})
    return cart
  }

  static async getCart (deviceId) {
    const cart = await this.#findOrStart(deviceId)
    return this.#withTotals(cart)
  }

  static async addItem (deviceId,body) {
    const item = await menuService.getOneMenuItem(body.itemId)
    const size = body.size || (item.sizes[0] ? item.sizes[0].id : "")
    const extras = body.extras || []

    if(size && !item.sizes.some(one => one.id === size))
        throw new AppError(400,`this item has no ${size} size`)

    const unknownExtra = extras.find(id => !item.extras.some(one => one.id === id))
    if(unknownExtra) throw new AppError(400,`this item has no ${unknownExtra} extra`)

    const cart = await this.#findOrStart(deviceId)
    const key = this.#lineKey(item.id,size,extras)
    const line = cart.items.find(one => one.key === key)
    const qty = body.qty || 1

    if(line) line.qty += qty
    else cart.items.push({
        key,
        itemId : item.id,
        name : item.name,
        size,
        extras,
        price : this.#priceOf(item,size,extras),
        qty
    })

    await cart.save()
    return this.#withTotals(cart)
  }

  static async updateItem (deviceId,key,body) {
    const cart = await this.#findOrStart(deviceId)
    const line = cart.items.find(one => one.key === key)

    if(!line) throw new AppError(404,`this line is not in the cart any more`)

    line.qty = body.qty
    await cart.save()
    return this.#withTotals(cart)
  }

  static async removeItem (deviceId,key) {
    const cart = await this.#findOrStart(deviceId)
    const line = cart.items.find(one => one.key === key)

    if(!line) throw new AppError(404,`this line is not in the cart any more`)

    // the line has no _id, so it is taken out by its key
    cart.items = cart.items.filter(one => one.key !== key)
    await cart.save()
    return this.#withTotals(cart)
  }

  static async clearCart (deviceId) {
    const cart = await this.#findOrStart(deviceId)
    cart.items = []
    await cart.save()
    return this.#withTotals(cart)
  }
}

module.exports = cartService
