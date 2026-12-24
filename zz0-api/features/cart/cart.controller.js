const cartService = require("./cart.service");

exports.getCart = async (req, res) => {
    const cart = await cartService.getCart(req.params.deviceId)
    res.status(200).json({
        success: true,
        data : cart
    })
}

exports.addItem = async (req, res) => {
    const cart = await cartService.addItem(req.params.deviceId,req.body)
    res.status(201).json({
        success: true,
        message : `item is added to the cart successfully`,
        data : cart
    })
}

exports.updateItem = async (req, res) => {
    const cart = await cartService.updateItem(req.params.deviceId,req.params.key,req.body)
    res.status(200).json({
        success: true,
        message : `item is updated successfully`,
        data : cart
    })
}

exports.removeItem = async (req, res) => {
    const cart = await cartService.removeItem(req.params.deviceId,req.params.key)
    res.status(200).json({
        success: true,
        message : `item is removed from the cart successfully`,
        data : cart
    })
}

exports.clearCart = async (req, res) => {
    const cart = await cartService.clearCart(req.params.deviceId)
    res.status(200).json({
        success: true,
        message : `cart is cleared successfully`,
        data : cart
    })
}
