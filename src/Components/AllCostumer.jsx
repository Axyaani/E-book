import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function AllCostumer() {
  const [Data, setData] = useState([]);


  const handleData = () => {
    axios.get("http://localhost:3000/read/costumers").then((res) => {
      setData(res.data);
    });
  };
  const handleRemove = (id)=>{
    axios.delete(`http://localhost:3000/delete/costumer/${id}`).then(()=>{
           toast.success("Successfully Deleted ✅", {
          position: "top-right",
        });
      handleData()
    
    })
  }

  useEffect(() => {
    handleData();
   
  }, []);

  return (
    <> 
      <div className="flex flex-col items-center justify-center mt-8  pb-16 pt-16 md:-mt-28 h-screen ">
    
        {/* Header Title */}
        <h2 className="text-5xl font-bold text-blue-900 mb-6">List Costumers </h2>
   

          {/* <Link to="/costumer"><button className="px-10 py-2 shadow-lg bg-blue-800 space-x-10 text-white mt-0 pb-4 rounded-lg -ml-[450px]">Add Book</button></Link> */}
        
 
        {/* Table */}
        <table className="w-[900px] bg-white border border-gray-200 shadow-md rounded-lg mt-3">
          <thead>
            <tr className="bg-blue-500 text-white text-left text-sm uppercase tracking-wider">
              <th className="py-3 px-6">Name</th>
              <th className="py-3 px-6">Address</th>
              <th className="py-3 px-6">Number</th>
              <th className="py-3 px-6">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm divide-y divide-gray-200">
            {Data.map((item, index) => (
              <tr key={index} className="hover:bg-gray-100 transition">
                <td className="py-3 px-6">{item.name}</td>
                <td className="py-3 px-6">{item.address}</td>
                <td className="py-3 px-6">{item.number}</td>
             
                 <td className="py-3 px-6 space-x-2">
                   {/* Update icon only */}
            
                {/* Delete icon only */}
                <i onClick={()=>handleRemove(item._id)} className="fas fa-trash-alt text-red-500 hover:text-red-600 cursor-pointer text-xl"></i>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default AllCostumer;
