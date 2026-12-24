const mongoose = require("mongoose")

let connectionPromise = null

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) return mongoose.connection

    if (!process.env.DATABASE_URL) {
        throw new Error("DATABASE_URL is not set")
    }

    if (!connectionPromise) {
        connectionPromise = mongoose.connect(process.env.DATABASE_URL)
            .then((con) => {
                console.log(`Database is connected successfully at ${con.connection.name}`)
                return con
            })
            .catch((error) => {
                connectionPromise = null
                console.error(`Database Error: ${error.message}`)
                throw error
            })
    }

    return connectionPromise
}

module.exports = connectDB
