const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    BookName:{
        type:String,
        required:true
    },
    BookTitle:{
        type:String,
        required:true
    },
    Author:{
        type:String,
        required:true
    },
    SellingPrice:{
        type:String,
        required:true
    },
    PublishDate:{
        type:String,
        required:true
    }
},{timestamps:true});



// after schema make model then export
const Book = mongoose.model("Books",bookSchema);


// export

module.exports = {Book}