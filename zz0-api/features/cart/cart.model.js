const mongoose = require("mongoose")

const cartItemSchema = new mongoose.Schema({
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
        default : "regular"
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

const cartSchema = new mongoose.Schema({
    deviceId : {
        type : String,
        required : [true ,"deviceId is required"],
        unique : true
    },
    items : [cartItemSchema]
},{
    timestamps : true,
    versionKey : false,
    id : false
});

const cart = mongoose.model("cart",cartSchema)
module.exports = cart
