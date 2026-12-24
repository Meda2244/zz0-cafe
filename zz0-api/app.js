require("dotenv").config()
const express = require("express")
const path = require("path")
const morgan = require("morgan")
const menuRouter = require("./features/menu/menu.route");
const cartRouter = require("./features/cart/cart.route");
const reservationsRouter = require("./features/reservations/reservations.route");
const authRouter = require("./features/auth/auth.route");
const usersRouter = require("./features/users/users.route");
const ordersRouter = require("./features/orders/orders.route");
const reviewsRouter = require("./features/reviews/reviews.route");
const globalError = require("./middlewares/globalError");
const connectDB = require("./config/connectDB");
const app = express()

app.set("query parser","extended")

app.use(express.static(path.join(__dirname,"public")))

app.use(express.json())
app.use(morgan("dev"))


app.use((req,res,next) =>{
    res.setHeader("Access-Control-Allow-Origin","*")
    res.setHeader("Access-Control-Allow-Headers","Content-Type, Authorization")
    res.setHeader("Access-Control-Allow-Methods","GET,POST,PATCH,DELETE,OPTIONS")
    if(req.method == "OPTIONS") return res.sendStatus(204)
    next()
})

// Every request waits for the (cached) database connection. This keeps
// serverless deployments on Vercel working on cold starts as well as locally.
app.use(async (req,res,next) =>{
    try{
        await connectDB()
        next()
    }catch(error){
        next(error)
    }
})

app.get("/" ,(req,res) =>{
 res.status(200).send()
})

app.use("/menu",menuRouter)
app.use("/cart",cartRouter)
app.use("/reservations",reservationsRouter)
app.use("/auth",authRouter)
app.use("/users",usersRouter)
app.use("/orders",ordersRouter)
app.use("/reviews",reviewsRouter)

app.use((req,res) =>{
    res.status(404).sendFile(path.join(__dirname,"public","error.html"))
})

app.use(globalError)

module.exports = app
