const {verify} = require("../utils/token");
const Users = require("../features/users/users.model");

// the booking form works signed out too, so the token is read only when it is there
const optionalAuth = async (req,res,next) =>{
    const header = req.headers.authorization || ""

    if(!header.startsWith("Bearer ")) return next()

    const payload = verify(header.split(" ")[1])
    if(!payload) return next()

    const user = await Users.findById(payload.id)
    if(user && !user.isDeleted) req.user = user

    next()
}

module.exports = optionalAuth
