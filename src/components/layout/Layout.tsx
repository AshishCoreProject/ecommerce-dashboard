import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";


const Layout = () => {
  return (
    <div className="flex h-screen w-full">
      {/* Sidebar (fixed on the left) */}
      <Sidebar />

      {/* Main content */}
      <div className="flex flex-col flex-1">
        {/* Navbar (dynamic sub-routes will show here) */}
        <Navbar />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-gray-100">
          {/* {children} */}
          <Outlet /> {/* 👈 Nested routes render here */}
        </main>
      </div>
    </div>
  );
};

export default Layout;
