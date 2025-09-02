import { NavLink, useNavigate } from "react-router-dom";
import { FiHome, FiPlusSquare, FiBookOpen, FiLogOut, FiFeather } from "react-icons/fi";

const Sidebar = ({ isOpen, setIsOpen }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("Usertoken");
    localStorage.removeItem("username");
    localStorage.removeItem("name");
    navigate("/");
  };

  return (
    <div
      className={`
        fixed left-0 h-screen w-64 shadow-lg bg-white
        flex flex-col justify-between transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
    >
      <div>
        <div
          className="p-6 border-b border-gray-200 hidden lg:flex items-center gap-2 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <FiFeather className="text-violet-700 text-3xl hover:text-violet-800 transition-colors" />
          <h2 className="text-xl font-bold text-gray-800">Blogify</h2>
        </div>


        <nav className="flex flex-col gap-6 p-6">
          <NavLink
            to="dashboard"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `flex items-center w-full px-4 py-2 text-lg font-bold transition duration-300 ${isActive
                ? "text-violet-800 bg-violet-200 border-r-4 border-violet-900"
                : "hover:text-violet-800 hover:bg-violet-100"
              }`
            }
          >
            <FiHome className="mr-4 text-xl" />
            Dashboard
          </NavLink>


          <NavLink
            to="addblog"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `flex items-center w-full px-4 py-2 text-lg font-bold transition duration-300 ${isActive
                ? "text-violet-800 bg-violet-200 border-r-4 border-violet-900"
                : "hover:text-violet-800 hover:bg-violet-100"
              }`
            }
          >
            <FiPlusSquare className="mr-4 text-xl " />
            Add Blog
          </NavLink>

          <NavLink
            to="bloglist"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `flex items-center w-full px-4 py-2 text-lg font-bold transition duration-300 ${isActive
                ? "text-violet-800 bg-violet-200 border-r-4 border-violet-900"
                : "hover:text-violet-800 hover:bg-violet-100"
              }`
            }
          >
            <FiBookOpen className="mr-4 text-xl " />
            Blog Lists
          </NavLink>

        </nav>
      </div>

      <div className="p-6 border-t border-gray-200">
        <button
          onClick={handleLogout}
          className="flex items-center text-lg font-bold text-red-600 hover:text-red-800 transition duration-300 w-full"
        >
          <FiLogOut className="mr-4 text-xl" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
