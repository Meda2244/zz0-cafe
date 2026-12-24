const AppError = require("../utils/AppError");
const {verify} = require("../utils/token");
const Users = require("../features/users/users.model");

// reads the Bearer token, checks it, and puts the user on the request
const protect = async (req,res,next) =>{
    const header = req.headers.authorization || ""

    if(!header.startsWith("Bearer "))
        return next(new AppError(401,`You have to sign in before doing this`))

    const payload = verify(header.split(" ")[1])
    if(!payload) return next(new AppError(401,`Your session is over, please sign in again`))

    const user = await Users.findById(payload.id)
    if(!user || user.isDeleted) return next(new AppError(401,`This account is not allowed to do this right now`))

    req.user = user
    next()
}

module.exports = protect
