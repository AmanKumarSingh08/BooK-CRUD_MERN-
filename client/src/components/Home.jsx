import React, { useEffect, useState } from "react";
import { bookBaseUrl } from "../axiosInstance";
import { MdDelete } from "react-icons/md";
import { FaPen } from "react-icons/fa";

//  ........................................ for save in bookform with the help of setBookForm
const Home = () => {
  const [bookForm, setBookForm] = useState({
    BookName: "",
    BookTitle: "",
    Author: "",
    SellingPrice: "",
    PublishDate: "",
  });

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setBookForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  console.log(bookForm);
  //.............................




  //.................... to get all Book data..................

  const [bookList, setBookList] = useState([]);
  const [isUpdating, setIsUpdating] = useState(false) // for updaing usestate

  const getAllbookList = async () => {
    try {
      const { data } = await bookBaseUrl.get("booklists");
      setBookList(data?.bookList);
      console.log("booklist", data);
      
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllbookList();
  }, []);
  //.............................................






//.... to delete book...............

const handleDelete = async(id)=>{
    try {
        const {data} = await bookBaseUrl.post("Deletebook",{
            Id:id,
        });
        if(data?.Success){
            alert(data?.Message);
            getAllbookList();
        }
        
    } catch (error) {
        console.log(error)
    }

}
//................................






//..... to upadte by id..........................


const handleUpdate = (data)=>{
    setBookForm(
        {
            BookName:data?.BookName,
            BookTitle:data?.BookTitle,
            Author:data?.Author,
            SellingPrice:data?.SellingPrice,
            PublishDate:data?.PublishDate,
        }
    );
    setIsUpdating(true)

}





  //... Handlesubmit  to post data in DB through Backend
  const handleSubmit = async () => {
    try {
      const { data } = await bookBaseUrl.post("/addbook", bookForm);
      if (data?.Success) {
        alert(data.message);
        setBookForm({
          BookName: "",
          BookTitle: "",
          Author: "",
          SellingPrice: "",
          PublishDate: "",
        });
      }
     
    } catch (error) {
      alert("Server error. Please try again later.");
      console.log(error);
    }
  };
  //.........................................

  return (
    <div className="w-full px-5 min-h-[calc(100vh-60px)] m-4">
      <div className="w-full grid grid-cols-5 gap-5">
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Book Name</label>
          <input
            type="text"
            placeholder="Book Name"
            className="w-full border border-gray-100 rounded-sm outline-1 outline-gray500"
            name="BookName"
            value={bookForm.BookName}
            onChange={handleFormChange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Book Title</label>
          <input
            type="text"
            placeholder="Book Title"
            className="w-full border border-gray-100 rounded-sm outline-1 outline-gray-500"
            name="BookTitle"
            value={bookForm.BookTitle}
            onChange={handleFormChange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Author</label>
          <input
            type="text"
            placeholder="Author"
            className="w-full border border-gray-100 rounded-sm outline-1 outline-gray-500"
            name="Author"
            value={bookForm.Author}
            onChange={handleFormChange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Selling Price</label>
          <input
            type="text"
            placeholder="Selling Price"
            className="w-full border border-gray-100 rounded-sm outline-1 outline-gray-500"
            name="SellingPrice"
            value={bookForm.SellingPrice}
            onChange={handleFormChange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="">Publish Date</label>
          <input
            type="date"
            className="w-full border border-gray-100 rounded-sm outline-1 outline-gray-500"
            name="PublishDate"
            value={bookForm.PublishDate}
            onChange={handleFormChange}
          />
        </div>
      </div>
      <div className="w-full flex justify-end py-5">
        <button
          className="bg-gray-700 text-white h-9 w-22 rounded-md cursor-pointer"
          onClick={handleSubmit}
        >
          Submit
        </button>
      </div>

      <div className="w-full mt-10">
        <div className="w-full">
          <table className="w-full bg-white divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Book Name
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Book Title
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Author
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Selling Price
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Publish Date
                </th>
                <th className="tracking-wider px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {bookList?.map((book, index) => {
                return (
                  <tr className="hover:bg-gray-300" key={index}>
                    <td className="px-6 py-3 whitespace-nowrap">
                      {book?.BookName}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap">
                      {book?.BookTitle}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap">
                      {book?.Author}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap">
                      {book?.SellingPrice}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap">
                      {book?.PublishDate}
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="w-20 flex justify-center gap-5">
                        <div className="h-8 w-8 flex justify-center items-center bg-red-100 text-red-600 cursor-pointer" onClick={()=>handleDelete(book._id)}>
                          <span>
                            <MdDelete />
                          </span>
                        </div>
                        <div className="h-8 w-8 flex justify-center items-center bg-green-100 text-green-600 cursor-pointer" onClick={()=>handleUpdate(book)}>
                          <span>
                            <FaPen />
                          </span>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Home;
