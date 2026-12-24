const { createOrder, getMyOrders, getAllOrders, updateStatus } = require("./orders.controller");

const protect = require("../../middlewares/auth");
const role = require("../../middlewares/role");

const router = require("express").Router()

router.route("/").post(protect, createOrder).get(protect, role("admin"), getAllOrders)
router.route("/mine").get(protect, getMyOrders)
router.route("/:id/status").patch(protect, role("admin"), updateStatus)

module.exports = router
