const crypto = require("crypto");
const Users = require("../users/users.model");
const AppError = require("../../utils/AppError");
const {sign} = require("../../utils/token");

const publicUser = user =>{
    const clean = user.toObject()
    delete clean.password
    delete clean.confirmOTP
    delete clean.confirmOTPExpires
    delete clean.resetToken
    delete clean.resetTokenExpires
    return clean
}

class authService {
  static async signup (body) {
    const there = await Users.findOne({email : body.email})
    if(there) throw new AppError(400,`this email already has an account with us, try signing in`)

    const user = new Users({name : body.name,email : body.email,password : body.password})
    const otp = user.createOTP()
    await user.save()

    // no mail server here, so the code comes back in the answer, it stands in for the email
    return {user : publicUser(user), otp}
  }

  static async confirmEmail (email,otp) {
    const user = await Users.findOne({email})
    if(!user) throw new AppError(404,`we do not have an account with this email`)

    const expired = !user.confirmOTPExpires || user.confirmOTPExpires < Date.now()
    if(expired || user.confirmOTP !== otp)
        throw new AppError(400,`this code is wrong or its time is over, ask for a new one`)

    user.isConfirmed = true
    user.confirmOTP = undefined
    user.confirmOTPExpires = undefined
    await user.save()

    return publicUser(user)
  }

  static async resendOTP (email) {
    const user = await Users.findOne({email})
    if(!user) throw new AppError(404,`we do not have an account with this email`)
    if(user.isConfirmed) throw new AppError(400,`this email is already confirmed, you can sign in`)

    const otp = user.createOTP()
    await user.save()

    return {user : publicUser(user), otp}
  }

  static async login (email,password) {
    const user = await Users.findOne({email})
    if(!user) throw new AppError(401,`the email or the password is wrong`)
    if(!user.isConfirmed) throw new AppError(403,`confirm your email first, the code is in your inbox`)

    if(!user.verifyPassword(password))
        throw new AppError(401,`the email or the password is wrong`)

    const token = sign({id : user._id.toString(),role : user.role,exp : Date.now() + 7 * 24 * 60 * 60 * 1000})
    return {token,user : publicUser(user)}
  }

  static async forgotPassword (email) {
    const user = await Users.findOne({email})

    if(user){
        const token = user.createResetToken()
        await user.save()
        // the reset link would go by mail, here it comes back in the answer
        return {message : `if this email is registered with us, a reset link is on its way`,token}
    }

    return {message : `if this email is registered with us, a reset link is on its way`}
  }

  static async resetPassword (token,password) {
    const hashed = crypto.createHash("sha256").update(token).digest("hex")
    const user = await Users.findOne({resetToken : hashed,resetTokenExpires : {$gt : Date.now()}})

    if(!user) throw new AppError(400,`this reset link is wrong or its time is over, ask for a new one`)

    user.password = password
    user.resetToken = undefined
    user.resetTokenExpires = undefined
    await user.save()

    return publicUser(user)
  }

  static async whoAmI (id) {
    const user = await Users.findById(id)
    if(!user) throw new AppError(404,`this account is not here any more`)
    return publicUser(user)
  }
}

module.exports = authService
