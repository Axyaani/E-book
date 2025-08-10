import { useState } from "react"
import axios from "axios"
import Footer from "./Footer"
import Header from "./Header"
import { toast } from "react-toastify"

export default function Customer() {
  const [name,setName]= useState("")
  const [Address,setAddress]= useState("")
  const[Phone,setPhone]= useState("")

    const handlePost=(e)=>{
      e.preventDefault()
      axios.post("http://localhost:3000/create/costumers",{
        "name":name,
        "address":Address,
        "number":Phone
    
  
      }).then(()=>{
              toast.success("Successfully Registered ✅", {
          position: "top-right",
        });
          setName("");        // Clear name
          setAddress("");       // Clear email
          setPhone(""); 
       
      })
  
    }
  
  return (
  <div>
    <Header/>
     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-red-200 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 -mt-10">
        {/* Title */}
        <h2 className="text-2xl font-bold text-indigo-700 text-center pb-6">Add Customer</h2>
      

        {/* Form */}
        <form className="space-y-5">
          {/* Name */}
          <div className="flex items-center border border-gray-300 rounded-lg px-3">
            <i className="fa-solid fa-user text-gray-500"></i>
            <input value={name} onChange={(e)=>setName(e.target.value)} type="text" placeholder="Customer Name" required className="w-full px-3 py-2 outline-none"/>
          </div>

          {/* Address */}
          <div className="flex items-center border border-gray-300 rounded-lg px-3">
            <i className="fa-solid fa-location-dot text-gray-500"></i>
            <input value={Address} onChange={(e)=>setAddress(e.target.value)}
              type="text"
              placeholder="Customer Address"
              required
              className="w-full px-3 py-2 outline-none"
            />
          </div>

          {/* Number */}
          <div className="flex items-center border border-gray-300 rounded-lg px-3">
            <i className="fa-solid fa-phone text-gray-500"></i>
            <input value={Phone} onChange={(e)=>setPhone(e.target.value)}
              type="tel"
              placeholder="Phone Number"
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
    <Footer/>
  </div>
   
  );
}
