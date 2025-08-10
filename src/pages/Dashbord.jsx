import { Outlet } from "react-router-dom";
import Sidebar from "../Components/side"

function Dashboard() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </div>
    </div>
  );
}

export default Dashboard;