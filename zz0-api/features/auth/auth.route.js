const { signup, confirmEmail, resendOTP, login, forgotPassword, resetPassword, me, updateMe } = require("./auth.controller");
const protect = require("../../middlewares/auth");

const router = require("express").Router()

router.post("/signup", signup)
router.post("/confirm-email", confirmEmail)
router.post("/resend-otp", resendOTP)
router.post("/login", login)
router.post("/forgot-password", forgotPassword)
router.patch("/reset-password/:token", resetPassword)
router.route("/me").get(protect, me).patch(protect, updateMe)

module.exports = router
