const mongoose = require("mongoose")
const crypto = require("crypto")

const userSchema = new mongoose.Schema({
    name : {
        type : String ,
        required : [true ,"name is required"],
        minLength : [3,"name must be 3 char or more"]
    },
    email : {
        type : String,
        required : [true ,"email is required"],
        unique : true,
        lowercase : true,
        trim : true
    },
    password : {
        type : String,
        required : [true ,"password is required"],
        minLength : [8,"password must be 8 char or more"]
    },
    role : {
        type : String,
        enum : ["user","admin"],
        default : "user"
    },
    confirmOTP : {
        type : String
    },
    confirmOTPExpires : {
        type : Date
    },
    isConfirmed : {
        type : Boolean,
        default : false
    },
    resetToken : {
        type : String
    },
    resetTokenExpires : {
        type : Date
    },
    theme : {
        type : String,
        enum : ["light","dark"],
        default : "light"
    },
    isDeleted : {
        type : Boolean,
        default : false
    }
},{
    timestamps : true,
    versionKey : false
});

// the password is kept as salt and hash, never as the word she typed
userSchema.pre("save",function() {
    if(!this.isModified("password")) return
    const salt = crypto.randomBytes(16).toString("hex")
    this.password = `${salt}:${crypto.scryptSync(this.password,salt,32).toString("hex")}`
})

userSchema.methods.verifyPassword = function(typed) {
    const [salt,hash] = (this.password || "").split(":")
    if(!salt || !hash) return false
    return crypto.scryptSync(typed,salt,32).toString("hex") === hash
}

// a 6 digit code for the confirmation, and a token for the reset link
userSchema.methods.createOTP = function() {
    this.confirmOTP = String(crypto.randomInt(100000,999999))
    this.confirmOTPExpires = Date.now() + 10 * 60 * 1000
    return this.confirmOTP
}

userSchema.methods.createResetToken = function() {
    const token = crypto.randomBytes(24).toString("hex")
    this.resetToken = crypto.createHash("sha256").update(token).digest("hex")
    this.resetTokenExpires = Date.now() + 15 * 60 * 1000
    return token
}

userSchema.pre(["find", "findOne", "findOneAndUpdate"], function() {
    const filter = this.getFilter()
    if(filter.isDeleted === undefined)
        filter.isDeleted = false
})

// the password and the codes never go back to the client
userSchema.set("toJSON",{
    transform : (doc,returned) =>{
        delete returned.password
        delete returned.confirmOTP
        delete returned.confirmOTPExpires
        delete returned.resetToken
        delete returned.resetTokenExpires
        return returned
    }
})

const users = mongoose.model("user",userSchema)
module.exports = users
