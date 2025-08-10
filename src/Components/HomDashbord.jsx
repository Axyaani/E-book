import { useEffect, useState } from "react";
import axios from "axios";

export default function HomDashboard() {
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
      alert("deleted Successfully")
            // toast.success("Deleted successfully!");
      handleData()
      handleAllDocs()
    
    })
  }

  useEffect(() => {
    handleData();
    handleAllDocs()
   
  }, []);
//   ----------------------------------------------------------------
  const [Dataa, setDataa] = useState([]);
      const [totalCostumer, setTotalCostumer]= useState([])
    const handleAllDocss = ()=>{
      axios.get("http://localhost:3000/allDoc/costumers").then((res)=>{
        setTotalCostumer(res.data.AllDocs)
        
      })
      
    }


  const handleDataa = () => {
    axios.get("http://localhost:3000/read/costumers").then((res) => {
      setDataa(res.data);
    });
  };
  const handleRemovee = (id)=>{
    axios.delete(`http://localhost:3000/delete/costumer/${id}`).then(()=>{
      alert("deleted Successfully")
            // toast.success("Deleted successfully!");
      handleData()
    
    })
  }

  useEffect(() => {
    handleData();
    handleAllDocss()
   
  }, []);


  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Total Books */}
        <div className="flex items-center justify-between rounded-2xl bg-white p-6 shadow">
          <div>
            <p className="text-sm text-gray-500">Total Books</p>
            <p className="text-3xl font-extrabold text-blue-700">
             {totalBoks>0 ? totalBoks : 0}
            </p>
          </div>
          <i className="fa-solid fa-book-open text-4xl text-blue-600"></i>
        </div>

        {/* Total Customers */}
        <div className="flex items-center justify-between rounded-2xl bg-white p-6 shadow">
          <div>
            <p className="text-sm text-gray-500">Total Customers</p>
            <p className="text-3xl font-extrabold text-emerald-700">
             {totalCostumer>0 ? totalCostumer : 0}
            </p>
          </div>
          <i className="fa-solid fa-users text-4xl text-emerald-600"></i>
        </div>
      </div>
    </div>
  );
}
