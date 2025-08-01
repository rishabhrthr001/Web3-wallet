const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://rishabhrthr001:Papa%409811@cluster0.a0mwf9r.mongodb.net/");

const userSchema =  mongoose.Schema({
    username: String,
    password:String,
    publicKey:String,
    privateKey:String
})

const userModel = mongoose.model("users",userSchema);

module.exports ={
    userModel
};