const ApiFeatures = require("../../utils/ApiFeatures");
const AppError = require("../../utils/AppError");
const Menu = require("./menu.model");

class menuService {
  static #allowFields (obj,...fields){
   const newObj = {}
   fields.forEach(f => newObj[f] = obj[f]) 
   return newObj
   }

  static async getAllMenu (query) {
        const features = new ApiFeatures (Menu.find(),query).filter().sort().fields().search().pagination()
        const menu = await features.query;
        const menuCount = await Menu.countDocuments(features.query.getFilter())
        return {menu,menuCount}
    }

  static async getMenuStates (){
    const states = await Menu.aggregate([
        {$match : {isDeleted:false}},
        {$sort : {price :-1}},
        {$group :{
            _id :"$cat",
            itemsCount :{$sum :1},
            minPrice :{$min :"$price"},
            maxPrice : {$max :"$price"},
            avgPrice :{$avg :"$price"}
        }},
        {$project : {_id:0,cat:"$_id",itemsCount:1,minPrice:1,maxPrice:1,avgPrice:1}}
    ]);
    return states
  }

  static async getOneMenuItem(id){
    const item = await Menu.findOne({id : Number(id)})
    if(!item) throw new AppError(404,`No menu item found with this id ${id} `)
        return item
  }

  static async getOneMenuItemBySlug(slug){
    const item = await Menu.findOne({slug})
    if(!item) throw new AppError(404,`No menu item found with this slug ${slug} `)
        return item
  }

  static async createMenuItem(body){
    const itemData = this.#allowFields(body,"id","name","cat","price","desc","specs","img","cup","sizes","extras")
    const item = await Menu.create(itemData)
    item.isDeleted = undefined
    return item
  }

  static async updateMenuItem(id,body){
   const itemData = this.#allowFields(body,"name","cat","price","desc","specs","img","cup","sizes","extras")
   const item = await Menu.findOneAndUpdate({id : Number(id)},itemData,{ returnDocument: "after", runValidators: true })
   if(!item) throw new AppError(404,`No menu item found with this id ${id}`)
    return item
  }

  static async softDeleteMenuItem(id){
  const item = await Menu.findOneAndUpdate({id : Number(id)},{isDeleted:true,deletedAt:Date.now()},{returnDocument:"after"}).select("+isDeleted")
  if(!item) throw new AppError(404,`No menu item found with this id ${id}`)
    return item
  }

  static async deleteMenuItem(id){
  const item = await Menu.findOneAndDelete({id : Number(id)})
  if(!item) throw new AppError(404,`No menu item found with this id ${id}`)
    return null
}
}



module.exports = menuService
