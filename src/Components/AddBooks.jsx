import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"


export default function Books() {
  const [name,setName]= useState("")
  const [author,setAuthor]= useState("")
  const[category,setCategory]= useState("")
  const [price,setPrice]= useState("")
   const navigate = useNavigate()
    const handlePost=(e)=>{
      e.preventDefault()
      axios.post("http://localhost:3000/create/books",{
        "name":name,
        "author":author,
        "category":category,
        "price":price

    
  
      }).then(()=>{
       
          toast.success("Successfully Registered ✅", {
          position: "top-right",
        });
          setName("");        // Clear name
          setAuthor("");       // Clear email
          setCategory(""); 
          setPrice("")
         navigate("/dashbord")
      })
  
    }
  
  return (
  <div>

     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-red-200 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 -mt-10">
        {/* Title */}
        <h2 className="text-2xl font-bold text-indigo-700 text-center pb-6">Add Book</h2>
      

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
              type="tex"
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
          <button onClick={handlePost}  className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition">
            Save
          </button>
        </form>
      </div>
    </div>
 
  </div>
   
  );
}
