const {Book} = require("../model/book.model")

const handleBookStoreController = async(req,res)=>{
    try {
        const body = req.body;

        if(!body.BookName || !body.BookTitle || !body.Author || !body.SellingPrice){
            return res.status(400) .json({message:"All field is required",Success:false});

        }

        const bookAdd = await Book.insertOne(body);

        if (bookAdd){
            return res.status(201).json({message:"Data Created Succesfully",Success:true,Id: bookAdd?._id,})
        } // always use if created function 

    } catch (error) {
        return res.status(500).json({message:error.message , Success:false})
    }

};

//to get all book list
const handleBookListController = async (req,res)=>{
    try {
        const bookList  = await Book.find({});
        return res.status(200).json({
            Message:"All Book fetched succesfully",
            Success:true,
            TotalCount:bookList.length,
            bookList: bookList,
        });
    } catch (error) {
        return res.status(400).json({Message: error.message,Success:false})
    }

}



//DELETE BOOK BY ID 
const handleBookDeleteController = async (req,res)=>{
    const body = req.body
    try {
        const deleted = await Book.deleteOne({_id:body.Id})

        if(deleted.acknowledged){
            return res.json({
                Message:"Book Deleted Succesfully",
                Success:true
            })
            
        }
    } catch (error) {
        return res.status(400).json({Message: error.message,Success:false})
    }
}



//UPDATE BY ID

const handleBookUpdateController = async (req,res)=>{
    try {

        const body = req.body;

        const updating = await Book.updateOne({_id:body.id},{$set:body})

        if(updating?.acknowledged){
            return res.json({
                Message:"Book Updated succesfully",
                Success:true,
            })

        }
    } catch (error) {
        return res.status(400).json({Message:error.message,Success:false})
        
    }
}



module.exports = {handleBookStoreController, handleBookListController,handleBookDeleteController,handleBookUpdateController}