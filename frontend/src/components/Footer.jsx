import { Link, NavLink } from "react-router-dom";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";
import logo from "../assets/logo.png";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20 rounded-2xl">

      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">

        {/* About */}
        <div>
          <NavLink to="/home" className="flex items-center">
            <img
              src={logo}
              alt="Logo"
              className="w-30 h-auto object-contain"
            />
          </NavLink>

          <p className="text-sm">
            StackPeak is a simple job portal where you can search jobs,
            explore companies and apply easily.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h2>

          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-blue-500">
                Home
              </Link>
            </li>

            <li>
              <Link to="/jobs" className="hover:text-blue-500">
                Careers
              </Link>
            </li>

            <li>
              <Link to="/browse" className="hover:text-blue-500">
                Explore Roles
              </Link>
            </li>

            <li>
              <Link to="/about" className="hover:text-blue-500">
                About
              </Link>
            </li>
            <li>
              <Link to="/companies" className="hover:text-blue-500">
                Companies
              </Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">
            Support
          </h2>

          <ul className="space-y-2 text-sm">
            <li className="hover:text-blue-500 cursor-pointer">
              Help Center
            </li>

            <li className="hover:text-blue-500 cursor-pointer">
              Privacy Policy
            </li>

            <li className="hover:text-blue-500 cursor-pointer">
              Terms & Conditions
            </li>

            <Link to="/contact" className="hover:text-blue-500">
                Contact Us
              </Link>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">
            Follow Us
          </h2>

          <div className="flex gap-4 text-xl ">

            <a href="#" className="hover:text-blue-500">
              <FaFacebook />
            </a>
          

            <a href="#" className="hover:text-blue-600">
              <FaInstagram />
            </a>

            <a href="#" className="hover:text-blue-600">
              <FaLinkedin />
            </a>

            <a href="#" className="hover:text-blue-600">
              <FaTwitter />
            </a>
            

          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 text-center py-4 text-sm">
        © {new Date().getFullYear()} StackPeak. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;