import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "react-toastify"


export default function UpdateBooks() {
  const [name,setName]= useState("")
  const [author,setAuthor]= useState("")
  const[category,setCategory]= useState("")
  const [price,setPrice]= useState("")
const parms = useParams()
const navigate =useNavigate()
    const handlesignleDate =()=>{
    axios.get(`http://localhost:3000/read/single/books/${parms.id}`).then((res)=>{
      setName(res.data[0].name),
      setAuthor(res.data[0].author),
      setCategory(res.data[0].category),
      setPrice(res.data[0].price)


    })
  }

useEffect(() => {
  if (parms.id) {
    handlesignleDate();
  }
}, [parms.id]);

    const handleUpdate=(e)=>{
    e.preventDefault()
    axios.put(`http://localhost:3000/update/books/${parms.id}`,{
      "name":name,
      "author":author,
      "category":category,
      "price":price

    }).then(()=>{
              toast.success("Successfully Updated ✅", {
          position: "top-right",
        });
       navigate("/dashbord")
    })

  }


  
  return (
  <div>

     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-red-200 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 -mt-10">
        {/* Title */}
        <h2 className="text-2xl font-bold text-indigo-700 text-center pb-6">Update Book</h2>
      

        {/* Form */}
        <form className="space-y-5">
          {/* Name */}
          <div className="flex items-center border border-gray-300 rounded-lg px-3">
            <i className="fa-solid fa-book text-gray-500"></i>
            <input value={name} onChange={(e)=>setName(e.target.value)} type="text" placeholder="Book Name" required className="w-full px-3 py-2 outline-none"/>
          </div>

          {/* Address */}
          <div className="flex items-center border border-gray-300 rounded-lg px-3">
            <i className="fa-solid fa-user text-gray-500"></i>
            <input value={author} onChange={(e)=>setAuthor(e.target.value)}
              type="text"
              placeholder="Book Author"
              required
              className="w-full px-3 py-2 outline-none"
            />
          </div>

          {/* Number */}
          <div className="flex items-center border border-gray-300 rounded-lg px-3">
            <i className="fa-solid   fa-layer-group text-gray-500"></i>
          
            <input value={category} onChange={(e)=>setCategory(e.target.value)}
              type="text"
              placeholder="Book Category"
              required
              className="w-full px-3 py-2 outline-none"
            />
          </div>
              <div className="flex items-center border border-gray-300 rounded-lg px-3">
            <i className="fa-solid fa-money-bill text-gray-500"></i>
          
            <input value={price} onChange={(e)=>setPrice(e.target.value)}
              type="number"
              placeholder="Book price"
              required
              className="w-full px-3 py-2 outline-none"
            />
          </div>

          {/* Submit Button */}
          <button onClick={handleUpdate}  className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition">
            Update Book
          </button>
        </form>
      </div>
    </div>
 
  </div>
   
  );
}
