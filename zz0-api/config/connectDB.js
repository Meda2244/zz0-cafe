const mongoose =require("mongoose")


const connectDB = async()=>{
    try{
     const con = await mongoose.connect(process.env.DATABASE_URL)
     console.log(`Database is connected successfully at ${con.connection.name}`)
    }catch (error) {
     console.error(`Database Error: ${error}`)
     process.exit(1)
    }
}

module.exports = connectDB
