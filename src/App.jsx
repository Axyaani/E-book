import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Customer from "./Components/Costumer";
import Dashboard from "./pages/Dashbord";
import Allbooks from "./Components/AllBooks";
import AllCostumer from "./Components/AllCostumer";
import Books from "./Components/AddBooks";
import HomDashboard from "./Components/HomDashbord";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import UpdateBooks from "./Components/UpdateBooks";
import UpdateCustomer from "./Components/UpdateCostumer";

function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/add" element={<Books/>}/>

 
       <Route path="/costumer" element={<Customer/>}/>
        <Route path="/dashbord" element={<Dashboard />}>
        <Route index element={<HomDashboard/>} />
          <Route path="readB" element={<Allbooks />} />
           <Route path="readC" element={<AllCostumer/>}/>
            <Route path="add" element={<Books/>}/>
              <Route path="readB/updateBook/:id" element={<UpdateBooks />} />
             <Route path="readC/updateCostumer/:id" element={<UpdateCustomer/>}/>
            
    


        
        
        
        </Route>

    
    

    </Routes>
     <ToastContainer/>
    </>
    );
}

export default App;