const AppError = require("../utils/AppError");

// only the roles we name can pass, the rest are refused
const role = (...allowed) => (req,res,next) =>{
    if(!req.user) return next(new AppError(401,`You have to sign in before doing this`))
    if(!allowed.includes(req.user.role)) return next(new AppError(403,`Only ${allowed.join(" or ")} can do this`))
    next()
}

module.exports = role
