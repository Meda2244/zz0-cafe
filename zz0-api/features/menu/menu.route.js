const { getAllMenu, getMenuStates, getOneMenuItem, createMenuItem, updateMenuItem, deleteMenuItem, softDeleteMenuItem, getOneMenuItemBySlug } = require("./menu.controller");

const protect = require("../../middlewares/auth");
const role = require("../../middlewares/role");

const router = require("express").Router()

router.route("/").get(getAllMenu).post(protect, role("admin"), createMenuItem)
router.route("/get-states").get(getMenuStates)
router.route("/slug/:slug").get(getOneMenuItemBySlug)
router.route("/:id").get(getOneMenuItem) .patch(protect, role("admin"), updateMenuItem).delete(protect, role("admin"), deleteMenuItem)
router.route("/:id/soft-delete").patch(protect, role("admin"), softDeleteMenuItem)

module.exports = router
