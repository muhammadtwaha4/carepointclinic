
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  HeartPulse,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-300 ${
      isActive
        ? "text-[#1675C5]"
        : "text-[#172B3A] hover:text-[#1675C5]"
    }`;

  const closeMenu = () => {
    setIsOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="relative z-50 bg-white">
      <nav className="mx-auto max-w-[1450px] bg-white px-5 sm:px-8 lg:px-12 rounded-bl-2xl rounded-br-2xl shadow-[0_4px_25px_rgba(23,43,58,0.07)]">
        <div className="flex h-[82px] items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF5FF]">
              <HeartPulse size={27} className="text-[#1675C5]" />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight text-[#172B3A]">
                CarePoint<span className="text-[#1675C5]">.</span>
              </h1>
              <p className="text-[9px] font-semibold tracking-[2px] text-gray-400">
                CLINIC & HEALTHCARE
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-9">

            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>

            {/* Services Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center gap-1.5 text-sm font-medium text-[#172B3A] hover:text-[#1675C5] transition-colors"
              >
                Services
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="absolute left-0 top-full pt-4 w-64">
                  <div className="rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
                    <Link
                      to="/services"
                      onClick={closeMenu}
                      className="block rounded-lg px-4 py-3 text-sm font-semibold text-[#1675C5] hover:bg-[#EAF5FF]"
                    >
                      All Services
                    </Link>

                    <Link
                      to="/services/general-checkup"
                      onClick={closeMenu}
                      className="block rounded-lg px-4 py-3 text-sm text-[#172B3A] hover:bg-[#EAF5FF] hover:text-[#1675C5]"
                    >
                      General Checkup
                    </Link>

                    <Link
                      to="/services/laboratory-diagnostics"
                      onClick={closeMenu}
                      className="block rounded-lg px-4 py-3 text-sm text-[#172B3A] hover:bg-[#EAF5FF] hover:text-[#1675C5]"
                    >
                      Laboratory & Diagnostics
                    </Link>

                    <Link
                      to="/services/emergency-care"
                      onClick={closeMenu}
                      className="block rounded-lg px-4 py-3 text-sm text-[#172B3A] hover:bg-[#EAF5FF] hover:text-[#1675C5]"
                    >
                      Emergency Care
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/doctors" className={navLinkClass}>
              Our Doctors
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </div>

          {/* Appointment Button */}
          <Link
            to="/contact"
            className="hidden lg:flex items-center gap-2 rounded-full bg-[#1675C5] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-200 transition-all duration-300 hover:bg-[#105D9D] hover:shadow-lg"
          >
            Book Appointment
            <ArrowUpRight size={17} />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF5FF] text-[#1675C5]"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden border-t border-gray-100 pb-6 pt-4">
            <div className="flex flex-col gap-1">

              <NavLink
                to="/"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-[#172B3A] hover:bg-[#EAF5FF]"
              >
                Home
              </NavLink>

              <NavLink
                to="/about"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-[#172B3A] hover:bg-[#EAF5FF]"
              >
                About Us
              </NavLink>

              {/* Mobile Services Dropdown */}
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center justify-between rounded-lg px-4 py-3 text-left text-sm font-medium text-[#172B3A] hover:bg-[#EAF5FF]"
              >
                Services
                <ChevronDown
                  size={17}
                  className={`transition-transform ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div className="ml-4 flex flex-col border-l-2 border-[#1675C5] pl-3">
                  <Link
                    to="/services"
                    onClick={closeMenu}
                    className="py-2.5 text-sm text-gray-600 hover:text-[#1675C5]"
                  >
                    All Services
                  </Link>

                  <Link
                    to="/services/general-checkup"
                    onClick={closeMenu}
                    className="py-2.5 text-sm text-gray-600 hover:text-[#1675C5]"
                  >
                    General Checkup
                  </Link>

                  <Link
                    to="/services/laboratory-diagnostics"
                    onClick={closeMenu}
                    className="py-2.5 text-sm text-gray-600 hover:text-[#1675C5]"
                  >
                    Laboratory & Diagnostics
                  </Link>

                  <Link
                    to="/services/emergency-care"
                    onClick={closeMenu}
                    className="py-2.5 text-sm text-gray-600 hover:text-[#1675C5]"
                  >
                    Emergency Care
                  </Link>
                </div>
              )}

              <NavLink
                to="/doctors"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-[#172B3A] hover:bg-[#EAF5FF]"
              >
                Our Doctors
              </NavLink>

              <NavLink
                to="/contact"
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-[#172B3A] hover:bg-[#EAF5FF]"
              >
                Contact
              </NavLink>

              <Link
                to="/contact"
                onClick={closeMenu}
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#1675C5] px-5 py-3.5 text-sm font-semibold text-white"
              >
                Book Appointment
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
