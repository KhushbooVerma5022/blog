import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import { FiMenu } from "react-icons/fi";
import { useState } from "react";

const UsersLayout = () => {
  const [isOpen, setIsOpen] = useState(false);
  const name = localStorage.getItem('name');

  return (
    <div className="flex min-h-screen">
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <main
        className="
          flex-1 
          bg-gray-100 
          p-6 
          transition-all 
          duration-300 
          ease-in-out 
          lg:ml-64 
          overflow-y-auto
        "
      >
        <div className="flex items-center gap-3 mb-6 lg:hidden">
          <button
            className="text-2xl text-violet-700"
            onClick={() => setIsOpen(true)}
          >
            <FiMenu />
          </button>
          <h1 className="text-xl font-bold text-gray-800">Welcome, {name}</h1>
        </div>

        <Outlet />
      </main>
    </div>
  );
};

export default UsersLayout;
