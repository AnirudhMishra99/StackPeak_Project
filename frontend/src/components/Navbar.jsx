import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import logo from "../assets/logo.png";
import { FaUser } from "react-icons/fa";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const token = useSelector((state) => state.auth.token);
  const isAdmin = user?.role?.toLowerCase() === "admin";

  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    dispatch(logout());
    navigate("/login");
  }

  const navStyle = ({ isActive }) =>
    `relative block py-2 md:py-0 transition-colors duration-300
  ${isActive ? "text-blue-600 after:w-full" : "text-gray-600 hover:text-blue-600 after:w-0"}
  after:content-[''] after:absolute after:left-0 after:-bottom-1
  after:h-[2px] after:bg-blue-600 after:transition-all after:duration-300`;
  return (
    <header className="w-full mt-4 py-1">
      <nav className="max-w-8xl mx-auto bg-gray-100 rounded-2xl px-10  flex items-center justify-between shadow">
        {/* Logo */}
        <NavLink to="/" className="flex items-center">
          <img src={logo} alt="Logo" className="w-36 object-contain" />
        </NavLink>

        {/* Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl  cursor-pointer"
        >
          ☰
        </button>

        {/* Links */}
        <div
          className={`absolute md:static top-37 left-0 w-full md:w-auto bg-gray-100 md:bg-transparent shadow md:shadow-none rounded-xl md:rounded-none z-50
          ${menuOpen ? "block" : "hidden"} md:flex`}
        >
          <div className="flex flex-col md:flex-row md:items-center gap-8 p-6 md:p-0 font-medium">
            <NavLink to="/" className={navStyle}>
              Home
            </NavLink>

            <NavLink to="/jobs" className={navStyle}>
              Careers
            </NavLink>

            <NavLink to="/browse" className={navStyle}>
              Explore Roles
            </NavLink>
            <NavLink to="/about" className={navStyle}>
              About
            </NavLink>
            <NavLink to="/contact" className={navStyle}>
              Contact
            </NavLink>

            {token && (
              <NavLink to="/profile" className={navStyle}>
                Profile
              </NavLink>
            )}

            {token && isAdmin && (
              <NavLink to="/admin" className={navStyle}>
                Admin
              </NavLink>
            )}
              {token ? (
  <button
    onClick={handleLogout}
    className=" md:hidden text-red-600 font-medium"
  >
    Logout
  </button>
) : (
  <button
    onClick={() => navigate("/login")}
    className=" md:hidden text-blue-600 font-medium"
  >
    Login
  </button>
)}

            {token && !isAdmin && (
              <NavLink to="/companies" className={navStyle}>
                Companies
              </NavLink>
            )}

            {token && !isAdmin && (
              <NavLink to="/applications" className={navStyle}>
                Applications
              </NavLink>
            )}

            {/* Mobile Login Button */}
            {/* {!token && (
              <button
                onClick={() => navigate("/login")}
                className=" md:hidden bg-blue-600 text-white px-5 py-2 rounded-xl  cursor-pointer"
              >
                Login
              </button>
            )} */}
          </div>
        </div>

        {/* Desktop Right Section */}
        {token ? (
          <div className="hidden md:flex items-center gap-4">
            <span className="bg-green-400 text-white px-4 py-2 rounded-xl text-sm hover:bg-green-500 flex items-center gap-2">

              {user?.fullName
                ? user.fullName.charAt(0).toUpperCase() + user.fullName.slice(1)
                : "User"}
              <FaUser />

            </span>

            <button
              onClick={handleLogout}
              className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700"
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="hidden md:block bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700  cursor-pointer mr-5"
          >
            Login
          </button>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
