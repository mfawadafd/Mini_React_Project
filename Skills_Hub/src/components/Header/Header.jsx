import { Link } from "react-router-dom";
import React, { useRef, useState } from "react";
import { Mail, Phone } from "lucide-react";
import useOnClickOutside from "../../hooks/useOnClickOutside";



export default function Header() {
  const ref = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useOnClickOutside(ref, () => setIsMenuOpen(false));

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuItems = [
    { label: "HOME", href: "/" },
    { label: "ABOUT FSH", href: "/About", isLink: true },
    { label: "COURSES", href: "#", isLink: false },
    { label: "CERTIFICATIONS", href: "#", isLink: false },
    { label: "CLIENTS", href: "#", isLink: false },
    { label: "MEDIA", href: "#", isLink: false },
  ];

  return (
    <header className="w-full bg-white/80 dark:bg-white-900/80 text-gray-800 dark:text-gray-100 shadow-sm fixed top-0 left-0 z-50 backdrop-blur-md transition-all duration-300">
      <div className="flex justify-between items-center px-4 sm:px-6 lg:px-8 py-3 sm:py-4" ref={ref}>
        {/* Logo */}
        <Link
          to="/"
          aria-label="Back to homepage"
          className="flex items-center flex-shrink-0"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 32 32"
            className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-blue-600 hover:text-blue-800 transition-colors"
          >
            <path d="M27.912 7.289l-10.324-5.961c-0.455-0.268-1.002-0.425-1.588-0.425s-1.133 0.158-1.604 0.433l0.015-0.008-10.324 5.961c-0.955 0.561-1.586 1.582-1.588 2.75v11.922c0.002 1.168 0.635 2.189 1.574 2.742l0.016 0.008 10.322 5.961c0.455 0.267 1.004 0.425 1.59 0.425 0.584 0 1.131-0.158 1.602-0.433l-0.014 0.008 10.322-5.961c0.955-0.561 1.586-1.582 1.588-2.75v-11.922c-0.002-1.168-0.633-2.189-1.573-2.742zM27.383 21.961c0 0.389-0.211 0.73-0.526 0.914l-0.004 0.002-10.324 5.961c-0.152 0.088-0.334 0.142-0.53 0.142s-0.377-0.053-0.535-0.145l0.005 0.002-10.324-5.961c-0.319-0.186-0.529-0.527-0.529-0.916v-11.922c0-0.389 0.211-0.73 0.526-0.914l0.004-0.002 10.324-5.961c0.152-0.090 0.334-0.143 0.53-0.143s0.377 0.053 0.535 0.144l-0.006-0.002 10.324 5.961c0.319 0.185 0.529 0.527 0.529 0.916z"></path>
            <path d="M22.094 19.451h-0.758c-0.188 0-0.363 0.049-0.515 0.135l0.006-0.004-4.574 2.512-5.282-3.049v-6.082l5.282-3.051 4.576 2.504c0.146 0.082 0.323 0.131 0.508 0.131h0.758c0.293 0 0.529-0.239 0.529-0.531v-0.716c0-0.2-0.11-0.373-0.271-0.463l-0.004-0.002-5.078-2.777c-0.293-0.164-0.645-0.26-1.015-0.26-0.39 0-0.756 0.106-1.070 0.289l0.010-0.006-5.281 3.049c-0.636 0.375-1.056 1.055-1.059 1.834v6.082c0 0.779 0.422 1.461 1.049 1.828l0.009 0.006 5.281 3.049c0.305 0.178 0.67 0.284 1.061 0.284 0.373 0 0.723-0.098 1.027-0.265l-0.012 0.006 5.080-2.787c0.166-0.091 0.276-0.265 0.276-0.465v-0.716c0-0.293-0.238-0.529-0.529-0.529z"></path>
          </svg>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 flex-1 ml-4 lg:ml-28">
          {menuItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className="text-[11px] lg:text-base font-semibold text-gray-700 px-1.5 lg:px-4 py-2 border-b-2 border-transparent hover:border-blue-600 hover:text-blue-600 transition-all duration-200 whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA Buttons */}
        <div className="hidden lg:flex items-center gap-2 lg:gap-4 flex-shrink-0">
          <button className="flex items-center gap-2 px-4 lg:px-6 py-2 font-semibold text-sm lg:text-base rounded-4xl bg-green-600 text-white hover:bg-green-700 transition-colors duration-200 cursor-pointer">
            Contact Us
            <span className="cursor-pointer">→</span>
          </button>

          <Link
            to="#"
            className="w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center rounded-full bg-purple-600 hover:bg-purple-700 cursor-pointer transition-colors duration-200"
            title="Email us"
          >
            <Mail className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
          </Link>

          <Link
            to="#"
            className="w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center rounded-full bg-green-500 hover:bg-green-600 cursor-pointer transition-colors duration-200"
            title="Call us"
          >
            <Phone className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
          </Link>
        </div>

        {/* Mobile CTA Buttons (Hidden on compact mobile screens to preserve space) */}
        <div className="hidden sm:flex lg:hidden items-center gap-2 flex-shrink-0">
          <button className="flex items-center gap-1 px-3 py-1.5 font-semibold text-xs sm:text-sm rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors duration-200 cursor-pointer">
            Contact
            <span className="cursor-pointer">→</span>
          </button>

          <Link
            to="#"
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-purple-600 hover:bg-purple-700 cursor-pointer transition-colors duration-200 text-sm sm:text-base"
            title="Email us"
          >
            <Mail className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
          </Link>

          <Link
            to="#"
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-green-500 hover:bg-green-600 cursor-pointer transition-colors duration-200 text-sm sm:text-base"
            title="Call us"
          >
            <Phone className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
          </Link>
        </div>

        {/* Hamburger Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 text-black hover:bg-gray-200 rounded-lg transition-colors duration-200"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            /* Close Icon */
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          ) : (
            /* Hamburger Icon */
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              ></path>
            </svg>
          )}
        </button>
      </div >

      {/* Mobile Navigation Menu */}
      {
        isMenuOpen && (
          <nav className="md:hidden bg-white border-t border-gray-200 shadow-lg animate-in fade-in duration-200">
            <div className="px-4 sm:px-6 py-3 space-y-2">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="block px-4 py-2 text-sm sm:text-base font-semibold text-gray-700 hover:bg-gray-100 hover:text-blue-600 rounded-lg transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}

              {/* Mobile CTA Actions */}
              <div className="pt-2 mt-2 border-t border-gray-200 space-y-2">
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 font-semibold text-sm rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors duration-200">
                  Contact Us
                  <span>→</span>
                </button>

                <div className="flex gap-2 justify-center">
                  <Link
                    to="#"
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-purple-600 hover:bg-purple-700 cursor-pointer transition-colors duration-200 text-lg"
                    title="Email us"
                  >
                    📧
                  </Link>

                  <Link
                    to="#"
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-green-500 hover:bg-green-600 text-white cursor-pointer transition-colors duration-200 text-lg"
                    title="Call us"
                  >
                    📞
                  </Link>
                </div>
              </div>
            </div>
          </nav>
        )
      }
    </header >
  );
}
