const { getAllUsers, getOneUser } = require("./users.controller");
const protect = require("../../middlewares/auth");
const role = require("../../middlewares/role");

const router = require("express").Router()

router.route("/").get(protect, role("admin"), getAllUsers)
router.route("/:id").get(protect, role("admin"), getOneUser)

module.exports = router
