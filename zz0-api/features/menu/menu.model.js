const  mongoose = require("mongoose")
const slugify = require("slugify")

const optionSchema = new mongoose.Schema({
    id : {
        type : String,
        required : [true ,"option id is required"]
    },
    name : {
        type : String,
        required : [true ,"option name is required"]
    },
    extra : {
        type : Number,
        default : 0
    }
},{
    versionKey : false,
    _id : false
});

const menuSchema = new mongoose.Schema({
    id : {
        type : Number,
        required : [true ,"id is required"],
        unique : true
    },
    name : {
        type : String ,
        required : [true ,"name is required"],
        unique : true ,
        minLength : [3,"name must be 3 char or more"],
        maxLength : [80 ,"name must be below 80 char "]
    },
    slug : {
     type :String
    },
    cat : {
        type :String,
        required : [true ,"cat is required"],
        enum : ["hot","iced","dessert","bakery"]
    },
     price : {
        type : Number,
        required : [true ,"price is required"],
        min : [1,"price must be positive value"],
    },
    desc : {
        type : String ,
        required : [true ,"desc is required"],
        minLength : [10,"desc must be 10 char or more"],
    },
    specs : [String],
    img : {
        type : String ,
        required : [true ,"img is required"]
    },
    cup : {
        type : Boolean,
        default : false
    },
    sizes : [optionSchema],
    extras : [optionSchema],
    isDeleted : {
        type :Boolean,
        default :false
    },
    deletedAt : {
        type :Date
    }
},{
    timestamps : true,
    versionKey :false,
    id : false
});


menuSchema.pre(["find", "findOne", "findOneAndUpdate"], function() {
    const filter = this.getFilter()
    if(filter.isDeleted === undefined)
        filter.isDeleted = false
})

menuSchema.pre('save',function() {
if(this.isModified("name")) this.slug = slugify(this.name,{lower:true})
})

menuSchema.pre("findOneAndUpdate",function(){
    const update = this.getUpdate()
    const name = update?.name ?? update?.$set?.name
    if(typeof name === "string" && name.trim())
        this.set({slug:slugify(name,{lower:true})})
})

const menu = mongoose.model("menu",menuSchema)
module.exports = menu
