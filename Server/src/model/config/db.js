const { default: mongoose } = require("mongoose")
const userModel=require("../model")



async function connectDB() {
try {
    

await mongoose.connect(process.env.MONGO_URI)

console.log("sucessfuly Connected With DataBase")
} catch (error) {

    console.log(error.message);

}   
 
}

module.exports=connectDB;