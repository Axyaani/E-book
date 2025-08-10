import { Link } from "react-router-dom";

function Header() {
    return ( 
        <>
          <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-gray-100">
        <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <i className="fa-solid fa-book text-indigo-600"></i>
            <span className="font-extrabold text-xl tracking-tight">
              E<span className="text-indigo-600">Book</span>ify
            </span>
          </div>
          <ul className="hidden md:flex items-center gap-6 text-sm">
           <Link to="/"><li className="hover:text-indigo-600 transition font-semibold text-xl">Home</li></Link> 
        
          <Link to="/dashbord"><li className="hover:text-indigo-600 transition font-semibold text-xl">Dashbord</li></Link>
    
          </ul>
         <Link to="/costumer"><button className="hidden md:inline-flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition">
            <i className="fa-solid fa-user"></i> Add Costumer
          </button></Link> 
          <button className="md:hidden p-2 rounded-lg hover:bg-gray-100">
            <i className="fa-solid fa-bars text-xl"></i>
          </button>
        </nav>
      </header>
        
        </>
     );
}

export default Header;