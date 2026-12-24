const menuService = require("./menu.service");

exports.getAllMenu = async (req, res) => {
    
    const {menu, menuCount} = await menuService.getAllMenu(req.query)
    res.status(200).json({
        success: true,
        menuCount,
        results: menu.length,
        data: menu
    })
}

    exports.getMenuStates = async (req, res) => {
    const states = await menuService.getMenuStates()
    res.status(200).json({
        success: true,
        data : states
    })
} 

    exports.getOneMenuItem = async (req, res) => {
    const item = await menuService.getOneMenuItem(req.params.id)
    res.status(200).json({
        success: true,
        data : item
    })
} 

    exports.getOneMenuItemBySlug = async (req, res) => {
    const item = await menuService.getOneMenuItemBySlug(req.params.slug)
    res.status(200).json({
        success: true,
        data : item
    })
}

    exports.createMenuItem = async (req, res) => {
    const item = await menuService.createMenuItem(req.body)
    res.status(201).json({
        success: true,
        message : `menu item is created successfully`,
        data : item
    })
}


    exports.updateMenuItem = async (req, res) => {
    const item = await menuService.updateMenuItem(req.params.id,req.body)
    res.status(200).json({
        success: true,
        message : `menu item is updated successfully`,
        data : item
    })
}


    exports.softDeleteMenuItem = async (req, res) => {
    const item = await menuService.softDeleteMenuItem(req.params.id)
    res.status(200).json({
        success: true,
        message : `menu item is deleted successfully`,
        data : item
    })
}


    exports.deleteMenuItem = async (req, res) => {
    await menuService.deleteMenuItem(req.params.id)
    res.status(204).send()
}
