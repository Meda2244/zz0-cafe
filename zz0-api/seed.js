require("dotenv").config()

const chalk = require("chalk")
const mongoose = require("mongoose")
const connectDB = require("./config/connectDB")
const Menu = require("./features/menu/menu.model")
const Users = require("./features/users/users.model")
const Reviews = require("./features/reviews/reviews.model")
const menu = require("./data/menu.json")

const adminName = process.env.ADMIN_NAME || "Cafe Admin"
const adminEmail = process.env.ADMIN_EMAIL
const adminPassword = process.env.ADMIN_PASSWORD
const userName = process.env.USER_NAME || "Demo User"
const userEmail = process.env.USER_EMAIL
const userPassword = process.env.USER_PASSWORD


const seed = async () =>{
    if (!adminEmail || !adminPassword || !userEmail || !userPassword) {
        console.error(chalk.red("Set ADMIN_EMAIL, ADMIN_PASSWORD, USER_EMAIL and USER_PASSWORD in .env before running the seed script"))
        process.exit(1)
    }

    await connectDB()

    await Menu.deleteMany({})
    await Menu.create(menu)

    await Users.deleteMany({})
    await Users.create([
        {name : adminName, email : adminEmail, password : adminPassword, role : "admin", isConfirmed : true},
        {name : userName, email : userEmail, password : userPassword, role : "user", isConfirmed : true}
    ])

    await Reviews.deleteMany({})
    await Reviews.create([
        {name : "Nour Hassan", since : "Regular since 2021", rating : 5, text : "The flat white is the best in Zamalek, and the window table makes it better. I come in at eight and stay until the light moves."},
        {name : "Omar Fathy", since : "Delivery regular", rating : 5, text : "Ordered delivery twice this week. Cups arrived hot, sealed and still crema-topped, which almost never happens."},
        {name : "Salma Adel", since : "Works from the cafe", rating : 5, text : "Booked the long table for a study afternoon. Quiet, warm light, and nobody rushed us out at four."}
    ])

    console.log(chalk.green(`${menu.length} menu items are saved`))
    console.log(chalk.green("2 users are saved using the accounts configured in .env"))
    console.log(chalk.green("3 reviews are saved"))
    await mongoose.connection.close()
}

seed()
