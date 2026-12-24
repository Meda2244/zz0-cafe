const AppError = require("../../utils/AppError");
const Orders = require("./orders.model");
const Cart = require("../cart/cart.model");

const statuses = ["placed","ready","collected","cancelled"]

class ordersService {
  static #allowFields (obj,...fields){
   const newObj = {}
   fields.forEach(f => newObj[f] = obj[f]) 
   return newObj
   }

  // the cart of this device becomes an order, and the cart is left empty
  static async createOrder (userId,deviceId) {
    if(!deviceId) throw new AppError(400,`send the deviceId of the cart you are ordering`)

    const cart = await Cart.findOne({deviceId})
    if(!cart || !cart.items.length) throw new AppError(400,`the cart is empty, add something from the menu first`)

    const items = cart.items.map(one => this.#allowFields(one,"key","itemId","name","size","extras","price","qty"))
    const subtotal = items.reduce((sum,one) => sum + one.price * one.qty,0)

    const order = await Orders.create({
        user : userId,
        items,
        subtotal,
        total : subtotal,
        status : "placed"
    })

    cart.items = []
    await cart.save()

    return order
  }

  static async getMyOrders (userId) {
    const orders = await Orders.find({user : userId}).sort({createdAt : -1})
    return orders
  }

  static async getAllOrders (query) {
    const filter = this.#allowFields(query,"status")
    Object.keys(filter).forEach(key => filter[key] === undefined && delete filter[key])
    const orders = await Orders.find(filter).sort({createdAt : -1})
    return orders
  }

  static async updateStatus (id,status) {
    if(!statuses.includes(status))
        throw new AppError(400,`status is one of ${statuses.join(", ")}`)

    const order = await Orders.findById(id)
    if(!order) throw new AppError(404,`No order found with this id ${id}`)

    order.status = status
    await order.save()
    return order
  }
}

module.exports = ordersService
