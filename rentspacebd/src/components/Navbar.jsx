import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { LogOut, User, Menu, X, ShieldCheck } from "lucide-react";
import useAuth from "../hooks/useAuth";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    setIsOpen(false);
    navigate("/auth/login");
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
      : "text-gray-600 hover:text-blue-600 font-medium transition";

  const mobileLinkClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-bold bg-blue-50 px-3 py-2.5 rounded-lg block"
      : "text-gray-700 hover:bg-gray-50 font-medium px-3 py-2.5 rounded-lg transition block";

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-3 sm:px-4 py-3.5 flex justify-between items-center gap-2">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="w-8 h-8 sm:w-9 sm:h-9 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold text-lg sm:text-xl">
            R
          </div>
          <span className="text-lg sm:text-2xl font-extrabold text-gray-800 tracking-tight">
            RentSpace <span className="text-blue-600">BD</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-7">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/listings" className={navLinkClass}>
            Properties
          </NavLink>
          <NavLink to="/featured" className={navLinkClass}>
            Featured
          </NavLink>
          <NavLink to="/dashboard/add-property" className={navLinkClass}>
            Post Ad
          </NavLink>
          <NavLink to="/dashboard/my-bookings" className={navLinkClass}>
            Dashboard
          </NavLink>

          {/* Only visible to Admin */}
          {user?.role === "admin" && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                isActive
                  ? "text-amber-600 font-bold border-b-2 border-amber-500 pb-1 flex items-center gap-1"
                  : "text-amber-600 hover:text-amber-700 font-semibold flex items-center gap-1 transition"
              }
            >
              <ShieldCheck size={16} /> Admin Panel
            </NavLink>
          )}
        </nav>

        {/* Desktop Auth Section */}
        <div className="hidden md:flex items-center space-x-3">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 bg-gray-100 px-3 py-1.5 rounded-full">
                <User size={16} className="text-blue-600" />
                {user.fullName || user.name}
                {user.role === "admin" && (
                  <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded-full font-bold uppercase">
                    Admin
                  </span>
                )}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer"
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          ) : (
            <>
              <Link
                to="/auth/login"
                className="text-gray-700 hover:text-blue-600 font-medium px-3 py-2 transition"
              >
                Login
              </Link>
              <Link
                to="/auth/register"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 shadow-sm transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Right Side: Direct Login/SignUp + Hamburger Menu Button */}
        <div className="flex md:hidden items-center gap-1.5">
          {!user ? (
            <>
              <Link
                to="/auth/login"
                onClick={() => setIsOpen(false)}
                className="text-xs font-semibold text-blue-600 border border-blue-600 px-2.5 py-1.5 rounded-lg"
              >
                Login
              </Link>
              <Link
                to="/auth/register"
                onClick={() => setIsOpen(false)}
                className="text-xs font-semibold bg-blue-600 text-white px-2.5 py-1.5 rounded-lg"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <span className="text-xs font-semibold text-gray-700 bg-gray-100 px-2.5 py-1 rounded-full max-w-[95px] truncate">
              {user.fullName || user.name}
            </span>
          )}

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 focus:outline-none p-1.5 rounded-lg hover:bg-gray-100"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu (All Pages) */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-1.5 shadow-lg">
          <NavLink to="/" onClick={() => setIsOpen(false)} className={mobileLinkClass}>
            Home
          </NavLink>
          <NavLink to="/listings" onClick={() => setIsOpen(false)} className={mobileLinkClass}>
            Properties
          </NavLink>
          <NavLink to="/featured" onClick={() => setIsOpen(false)} className={mobileLinkClass}>
            Featured
          </NavLink>
          <NavLink
            to="/dashboard/add-property"
            onClick={() => setIsOpen(false)}
            className={mobileLinkClass}
          >
            Post Ad
          </NavLink>
          <NavLink
            to="/dashboard/my-bookings"
            onClick={() => setIsOpen(false)}
            className={mobileLinkClass}
          >
            Dashboard
          </NavLink>

          {/* Only visible to Admin in Mobile */}
          {user?.role === "admin" && (
            <NavLink
              to="/admin"
              onClick={() => setIsOpen(false)}
              className="text-amber-700 bg-amber-50 font-semibold px-3 py-2.5 rounded-lg flex items-center gap-1.5"
            >
              <ShieldCheck size={16} /> Admin Panel
            </NavLink>
          )}

          {user && (
            <>
              <hr className="my-2 border-gray-100" />
              <div className="flex items-center justify-between pt-1 px-2">
                <span className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <User size={16} className="text-blue-600" />
                  {user.fullName || user.name}
                  {user.role === "admin" && (
                    <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded-full font-bold uppercase">
                      Admin
                    </span>
                  )}
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 text-red-600 bg-red-50 px-3 py-1.5 rounded-lg text-sm font-medium"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
