const ordersService = require("./orders.service");

exports.createOrder = async (req, res) => {
    const order = await ordersService.createOrder(req.user._id,req.body.deviceId)
    res.status(201).json({
        success: true,
        message : `your order is placed successfully`,
        data : order
    })
}

exports.getMyOrders = async (req, res) => {
    const orders = await ordersService.getMyOrders(req.user._id)
    res.status(200).json({
        success: true,
        results: orders.length,
        data : orders
    })
}

exports.getAllOrders = async (req, res) => {
    const orders = await ordersService.getAllOrders(req.query)
    res.status(200).json({
        success: true,
        ordersCount: orders.length,
        results: orders.length,
        data : orders
    })
}

exports.updateStatus = async (req, res) => {
    const order = await ordersService.updateStatus(req.params.id,req.body.status)
    res.status(200).json({
        success: true,
        message : `the order status is updated successfully`,
        data : order
    })
}
