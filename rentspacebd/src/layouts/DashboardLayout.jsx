import { Outlet, NavLink, Link } from "react-router-dom";
import { PlusCircle, CalendarCheck, Home, LogOut } from "lucide-react";
import useAuth from "../hooks/useAuth";

const DashboardLayout = () => {
  const { user, logoutUser } = useAuth();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${
      isActive ? "bg-blue-600 text-white shadow-sm" : "text-gray-300 hover:bg-gray-800 hover:text-white"
    }`;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-gray-900 text-white p-6 flex flex-col justify-between">
        <div>
          <Link to="/" className="text-2xl font-extrabold tracking-tight block mb-8">
            RentSpace <span className="text-blue-500">BD</span>
          </Link>

          <nav className="space-y-2">
            <NavLink to="/dashboard/my-bookings" className={linkClass}>
              <CalendarCheck size={18} /> My Bookings
            </NavLink>
            <NavLink to="/dashboard/add-property" className={linkClass}>
              <PlusCircle size={18} /> Add Property
            </NavLink>
          </nav>
        </div>

        <div className="pt-6 border-t border-gray-800 space-y-3 mt-8">
          <div className="text-xs text-gray-400 px-2">
            Logged in as <strong className="text-white block">{user?.name}</strong>
          </div>
          <Link to="/" className="flex items-center gap-2 text-sm text-gray-300 hover:text-white px-2 py-1.5">
            <Home size={16} /> Back to Website
          </Link>
          <button
            onClick={logoutUser}
            className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 px-2 py-1.5 w-full text-left"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
