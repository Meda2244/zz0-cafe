const mongoose = require("mongoose")

const referenceLetters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"

const reservationsSchema = new mongoose.Schema({
    reference : {
        type : String,
        unique : true
    },
    // the account that booked, empty when the table was booked signed out
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "user"
    },
    type : {
        type : String,
        enum : ["table","event","workshop","workspace"],
        default : "table"
    },
    date : {
        type : String,
        required : [true ,"date is required"],
        match : [/^\d{4}-\d{2}-\d{2}$/,"date looks like 2026-12-24"]
    },
    slot : {
        type : String,
        required : [true ,"slot is required"],
        match : [/^([01]\d|2[0-3]):[0-5]\d$/,"slot looks like 18:00"]
    },
    party : {
        type : Number,
        required : [true ,"party is required"],
        min : [1,"at least one guest"],
        max : [8,"our biggest table seats 8, call us for more"]
    },
    table : {
        type : Number
    },
    zone : {
        type : String
    },
    name : {
        type : String ,
        required : [true ,"name is required"],
        minLength : [3,"name must be 3 char or more"]
    },
    phone : {
        type : String,
        required : [true ,"phone is required"],
        match : [/^[0-9+\s-]{8,}$/,"this phone number does not look right"]
    },
    email : {
        type : String
    },
    notes : {
        type : String,
        maxLength : [300,"notes must be below 300 char"]
    },
    status : {
        type : String,
        enum : ["confirmed","cancelled"],
        default : "confirmed"
    },
    cancelledAt : {
        type : Date
    }
},{
    timestamps : true,
    versionKey : false,
    id : false
});

// every booking gets its own short reference, like ZZ0-4K2PN
reservationsSchema.pre("save",function() {
    if(this.isNew && !this.reference){
        let letters = ""
        for(let i = 0;i < 5;i++) letters += referenceLetters[Math.floor(Math.random() * referenceLetters.length)]
        this.reference = `ZZ0-${letters}`
    }
})

const reservations = mongoose.model("reservation",reservationsSchema)
module.exports = reservations
