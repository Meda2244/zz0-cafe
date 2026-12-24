const mongoose = require("mongoose")

const orderItemSchema = new mongoose.Schema({
    key : {
        type : String,
        required : [true ,"key is required"]
    },
    itemId : {
        type : Number,
        required : [true ,"itemId is required"]
    },
    name : {
        type : String,
        required : [true ,"name is required"]
    },
    size : {
        type : String,
        default : ""
    },
    extras : [String],
    price : {
        type : Number,
        required : [true ,"price is required"],
        min : [1,"price must be positive value"],
    },
    qty : {
        type : Number,
        required : [true ,"qty is required"],
        min : [1,"qty must be 1 or more"]
    }
},{
    versionKey : false,
    _id : false
});

const ordersSchema = new mongoose.Schema({
    orderNumber : {
        type : String,
        unique : true
    },
    // the account that placed the order
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "user",
        required : [true ,"user is required"]
    },
    // the cart lines as they were when the order was placed
    items : [orderItemSchema],
    subtotal : {
        type : Number,
        default : 0
    },
    total : {
        type : Number,
        default : 0
    },
    status : {
        type : String,
        enum : ["placed","ready","collected","cancelled"],
        default : "placed"
    }
},{
    timestamps : true,
    versionKey : false,
    id : false
});

const orderLetters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"

// every order gets its own number, like ZZ0-4K2PN8
ordersSchema.pre("save",function() {
    if(this.isNew && !this.orderNumber){
        let letters = ""
        for(let i = 0;i < 6;i++) letters += orderLetters[Math.floor(Math.random() * orderLetters.length)]
        this.orderNumber = `ZZ0-${letters}`
    }
})

const orders = mongoose.model("order",ordersSchema)
module.exports = orders
