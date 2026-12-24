const usersService = require("./users.service");

exports.getAllUsers = async (req, res) => {
    const {users, usersCount} = await usersService.getAllUsers(req.query)
    res.status(200).json({
        success: true,
        usersCount,
        results: users.length,
        data: users
    })
}

exports.getOneUser = async (req, res) => {
    const user = await usersService.getOneUser(req.params.id)
    res.status(200).json({
        success: true,
        data : user
    })
}
