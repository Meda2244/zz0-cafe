const mongoose = require("mongoose")

const reviewsSchema = new mongoose.Schema({
    // the account that wrote the review, empty when posted signed out
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "user"
    },
    name : {
        type : String,
        required : [true ,"name is required"],
        trim : true,
        minLength : [2,"name must be 2 char or more"],
        maxLength : [80,"name must be below 80 char"]
    },
    since : {
        type : String,
        trim : true,
        maxLength : [60,"since must be below 60 char"],
        default : "Guest"
    },
    rating : {
        type : Number,
        required : [true ,"rating is required"],
        min : [1,"rating must be between 1 and 5"],
        max : [5,"rating must be between 1 and 5"]
    },
    text : {
        type : String,
        required : [true ,"review text is required"],
        trim : true,
        minLength : [5,"review text must be 5 char or more"],
        maxLength : [500,"review text must be below 500 char"]
    }
},{
    timestamps : true,
    versionKey : false,
    id : false
});

const reviews = mongoose.model("review",reviewsSchema)
module.exports = reviews
