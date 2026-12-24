const authService = require("./auth.service");
const usersService = require("../users/users.service");

// POST /auth/signup
exports.signup = async (req, res) => {
    const {user,otp} = await authService.signup(req.body)
    res.status(201).json({
        success: true,
        message : `account is created successfully, the code is ${otp}`,
        data : user,
        otp
    })
}

// POST /auth/confirm-email
exports.confirmEmail = async (req, res) => {
    const user = await authService.confirmEmail(req.body.email,req.body.otp)
    res.status(200).json({
        success: true,
        message : `your email is confirmed, you can sign in now`,
        data : user
    })
}

// POST /auth/resend-otp
exports.resendOTP = async (req, res) => {
    const {otp} = await authService.resendOTP(req.body.email)
    res.status(200).json({
        success: true,
        message : `a new code is on its way, the code is ${otp}`,
        otp
    })
}

// POST /auth/login
exports.login = async (req, res) => {
    const {token,user} = await authService.login(req.body.email,req.body.password)
    res.status(200).json({
        status: "success",
        success: true,
        token,
        user
    })
}

// POST /auth/forgot-password
exports.forgotPassword = async (req, res) => {
    const answer = await authService.forgotPassword(req.body.email)
    res.status(200).json({
        success: true,
        message : answer.message,
        token : answer.token
    })
}

// PATCH /auth/reset-password/:token
exports.resetPassword = async (req, res) => {
    const user = await authService.resetPassword(req.params.token,req.body.password)
    res.status(200).json({
        success: true,
        message : `your password is changed, sign in with the new one`,
        data : user
    })
}

// GET /auth/me
exports.me = async (req, res) => {
    const user = await authService.whoAmI(req.user._id)
    res.status(200).json({
        status: "success",
        success: true,
        user
    })
}

// PATCH /auth/me
exports.updateMe = async (req, res) => {
    const user = await usersService.updateTheme(req.user._id,req.body.theme)
    res.status(200).json({
        success: true,
        message : `your account is updated successfully`,
        user
    })
}
