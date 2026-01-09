 const express = require("express");
const { handleBookStoreController, handleBookListController,handleBookDeleteController,handleBookUpdateController } = require("../controller/book.controller.js");

 const router = express.Router();


// @ route = http:locolhost:3000/book/addbook
 router.post("/addbook",handleBookStoreController)
 router.get("/booklists",handleBookListController)
 router.post("/deletebook",handleBookDeleteController)
 router.put("/updateebook",handleBookUpdateController)

 module.exports = router