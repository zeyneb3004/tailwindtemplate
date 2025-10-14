import React from "react";
import logo from "../../image/logo - Copy.svg";
import "./Navbar.css";
import listing from "../../image/listing.svg";
const Navbar = () => {
 
  return (
    <nav className="border-b-2 border-b-amber-50 bg-black">
  <div className="container mx-auto px-4 py-4 flex justify-between items-center">
    {/* Logo */}
    <a href="#">
      <img src={logo} alt="Logo" className="w-30 h-auto" />
    </a>

    {/* Menyu */}
    <ul className="hidden md:flex text-white text-base md:text-lg space-x-6 items-center">
      <li className="flex items-center">
        <a href="#">Home</a>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-4 h-4 ml-1 mt-1"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"
          />
        </svg>
      </li>
      <li><a href="#">Listing</a></li>
      <li><a href="#">Blog</a></li>
      <li><a href="#">Pages</a></li>
      <li><a href="#">About</a></li>
      <li><a href="#">Contact</a></li>
      <li><a href="#" className="border-2 border-amber-50 rounded-md px-4 py-2">Submit Listing</a></li>
    </ul>

    {/* Kiçik ekranlarda sadəcə ikon və ya boş yer qoya bilərsən */}
    <div className="md:hidden text-white">
      {/* Burada istəsən başqa element, ya boş qala bilər */}
    </div>
  </div>
</nav>
  );
};

export default Navbar;
