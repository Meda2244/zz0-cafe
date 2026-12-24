const Users = require("./users.model");
const AppError = require("../../utils/AppError");

class usersService {
  static async getAllUsers (query) {
    const limit = Math.min(Number(query.limit) || 20,100)
    const page = Math.max(Number(query.page) || 1,1)
    const users = await Users.find().skip((page - 1) * limit).limit(limit)
    const usersCount = await Users.countDocuments()
    return {users,usersCount}
  }

  static async getOneUser (id) {
    const user = await Users.findById(id)
    if(!user) throw new AppError(404,`No user found with this id ${id}`)
    return user
  }

  static async updateTheme (id,theme) {
    const user = await Users.findByIdAndUpdate(id,{theme},{returnDocument : "after",runValidators : true})
    if(!user) throw new AppError(404,`No user found with this id ${id}`)
    return user
  }
}

module.exports = usersService
