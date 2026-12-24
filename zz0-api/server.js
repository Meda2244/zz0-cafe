const chalk = require("chalk")
const app = require("./app")
const connectDB = require("./config/connectDB")


connectDB ()

const port = process.env.PORT || 5000

app.listen(port, () =>{
    console.log(chalk.bgMagentaBright(`Server is running at port ${port}`));
})
