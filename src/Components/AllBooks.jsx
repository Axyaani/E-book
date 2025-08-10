import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function Allbooks() {
  const [Data, setData] = useState([]);
    const [totalBoks, setTotalBooks]= useState([])
    const handleAllDocs = ()=>{
      axios.get("http://localhost:3000/allDoc/books").then((res)=>{
        setTotalBooks(res.data.AllDocs)
        
      })
      
    }


  const handleData = () => {
    axios.get("http://localhost:3000/read/books").then((res) => {
      setData(res.data);
    });
  };
  const handleRemove = (id)=>{
    axios.delete(`http://localhost:3000/delete/books/${id}`).then(()=>{
   toast.success("deleted Successfully ✅", {
          position: "top-right",
        });
      handleData()
      handleAllDocs()
    
    })
  }

  useEffect(() => {
    handleData();
    handleAllDocs()
   
  }, []);

  return (
    <>
      <div className="flex flex-col items-center justify-center   pb-0 pt-16 md:-mt-48 min-h-screen ">
    
        {/* Header Title */}
        <h2 className="text-5xl font-bold text-blue-900 mb-6">List Books </h2>
   

          <Link to="/dashbord/add"><button className="px-10 py-2 shadow-lg bg-blue-800 space-x-10 text-white mt-0 pb-4 rounded-lg -ml-[450px]">Add Book</button></Link>
        
 
        {/* Table */}
        <table className="w-[900px] bg-white border border-gray-200 shadow-md rounded-lg mt-3">
          <thead>
            <tr className="bg-blue-500 text-white text-left text-sm uppercase tracking-wider">
              <th className="py-3 px-6">Name</th>
              <th className="py-3 px-6">Author</th>
              <th className="py-3 px-6">Category</th>
              <th className="py-3 px-6">Price</th>
              <th className="py-3 px-6">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm divide-y divide-gray-200">
            {Data.map((item, index) => (
              <tr key={index} className="hover:bg-gray-100 transition">
                <td className="py-3 px-6">{item.name}</td>
                <td className="py-3 px-6">{item.author}</td>
                <td className="py-3 px-6">{item.category}</td>
                <td className="py-3 px-6">{item.price}</td>
                 <td className="py-3 px-6 space-x-2">
                   {/* Update icon only */}
               <Link to={`updateBook/${item._id}`} ><i className="fas fa-pen-to-square text-yellow-500 hover:text-yellow-600 cursor-pointer text-xl">
              </i></Link> 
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

export default Allbooks;
