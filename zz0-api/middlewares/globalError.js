const AppError = require("../utils/AppError");

const globalError = (err,req,res,next) =>{
    let error = err;
    if(error.kind == "ObjectId") error = new AppError(400,`this id ${error.value} not valid mongo id it must be 24 char`)
        if(error.code == 11000) {
            const message =`Duplicate key in field ${Object.entries(error.keyValue)[0][0]} and its value is ${Object.entries(error.keyValue)[0][1]} `
            error = new AppError(400,message)
        }
        if(error.name === "ValidationError"){
           const message=  Object.values(error.errors).map(err => err.message).join(", ");
           error = new AppError(400,message)
        }




    if(process.env.ENVIRONMENT == "development"){
        res.status(error.status || 500).json({
        success : false,
        message : error.message || `Something went wrong`,
        stack : error.stack,
    });
    }else{
        res.status(error.status || 500).json({
        success :false,
        message : error.message || `Something went wrong`
    })
}
} 

module.exports = globalError
