import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 bg-blue-900 text-white  p-6 -ml[100px] h-screen">
      <h1 className="text-2xl font-bold mb-8">
        <i className="fas fa-chart-line mr-2"></i>Dashboard
      </h1>
      <nav className="space-y-4">
        <Link to="/dashbord" className="block hover:text-blue-300">
          <i className="fas fa-home mr-2"></i>Home
        </Link>
        <Link to="/dashbord/readB" className="block hover:text-blue-300">
          <i className="fas fa-user mr-2"></i>Books
        </Link>
         <Link to="/dashbord/readC" className="block hover:text-blue-300">
          <i className="fas fa-user mr-2"></i>List Costumers
        </Link>
      </nav>
    </div>
  );
}

export default Sidebar;
