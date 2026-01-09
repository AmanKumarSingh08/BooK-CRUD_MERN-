const mongoose = require("mongoose");

const databaseConnection = async()=>{
    mongoose.connect("mongodb+srv://amanch2893_db_user:TZqx17Se4om8sORT@cluster0.xal8pvq.mongodb.net/",{
        dbName:"BookStore",
    })
    .then(()=>{
        console.log("Db Connected Succesfully")
    })
    .catch((err)=>{
        console.log("DB Connection Failed",err)
    })
};


module.exports =  databaseConnection;