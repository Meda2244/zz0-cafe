const { getCart, addItem, updateItem, removeItem, clearCart } = require("./cart.controller");

const router = require("express").Router()

router.route("/:deviceId").get(getCart).delete(clearCart)
router.route("/:deviceId/items").post(addItem)
router.route("/:deviceId/items/:key").patch(updateItem).delete(removeItem)

module.exports = router
