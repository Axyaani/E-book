import { useEffect, useState } from "react"
import axios from "axios"
import Footer from "./Footer"
import Header from "./Header"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "react-toastify"

export default function UpdateCostumer() {
  const [name,setName]= useState("")
  const [Address,setAddress]= useState("")
  const[Phone,setPhone]= useState("")
  const navigate = useNavigate()
  const parms = useParams()
    const handlesignleDate =()=>{
    axios.get(`http://localhost:3000/read/single/costumer/${parms.id}`).then((res)=>{
      setName(res.data[0].name),
      setAddress(res.data[0].address),
      setPhone(res.data[0]. number)
     


    })
  }
useEffect(() => {
  if (parms.id) {
    handlesignleDate();
  }
}, [parms.id]);

    const handleUpdate=(e)=>{
    e.preventDefault()
    axios.put(`http://localhost:3000/update/costumer/${parms.id}`,{
      "name":name,
      "address":Address,
      "number":Phone
     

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
        <h2 className="text-2xl font-bold text-indigo-700 text-center pb-6">Update Customer</h2>
      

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
          <button  onClick={handleUpdate}  className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition">
            Update Costumer
          </button>
        </form>
      </div>
    </div>
  
  </div>
   
  );
}
