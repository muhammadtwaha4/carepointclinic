
import React from "react";
import { Link } from "react-router-dom";
import {
  HeartPulse,
  MapPin,
  Phone,
  Mail,
  Clock,
 Globe,
Camera,
Users,
  ArrowUpRight,
  Heart,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-16 overflow-hidden rounded-tl-[35px] rounded-tr-[35px] bg-[#172B3A] text-white">

      {/* Main Footer */}
      <div className="mx-auto max-w-[1450px] px-6 sm:px-10 lg:px-16 pt-16 pb-12">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand Section */}
          <div>
            <Link to="/" className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1675C5]">
                <HeartPulse size={28} className="text-white" />
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  CarePoint<span className="text-[#43A5F5]">.</span>
                </h2>
                <p className="text-[9px] font-semibold tracking-[2px] text-gray-400">
                  CLINIC & HEALTHCARE
                </p>
              </div>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-gray-400">
              Your health is our priority. We are dedicated to providing
              quality healthcare, trusted medical services, and compassionate
              care for every patient.
            </p>

            {/* Social Icons */}
            <div className="mt-7 flex items-center gap-3">
             {[
  { icon: Globe, link: "#", label: "Facebook" },
  { icon: Camera, link: "#", label: "Instagram" },
  { icon: Users, link: "#", label: "LinkedIn" },
].map((social, index) => {
  const Icon = social.icon;

  return (
    <a
      key={index}
      href={social.link}
      aria-label={social.label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-all duration-300 hover:border-[#1675C5] hover:bg-[#1675C5] hover:text-white"
    >
      <Icon size={18} />
    </a>
  );
})}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-7 text-lg font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link to="/" className="transition hover:pl-2 hover:text-[#43A5F5]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:pl-2 hover:text-[#43A5F5]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition hover:pl-2 hover:text-[#43A5F5]">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="transition hover:pl-2 hover:text-[#43A5F5]">
                  Our Doctors
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:pl-2 hover:text-[#43A5F5]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="mb-7 text-lg font-semibold">
              Our Services
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link
                  to="/services/general-checkup"
                  className="transition hover:pl-2 hover:text-[#43A5F5]"
                >
                  General Checkup
                </Link>
              </li>
              <li>
                <Link
                  to="/services/laboratory-diagnostics"
                  className="transition hover:pl-2 hover:text-[#43A5F5]"
                >
                  Laboratory & Diagnostics
                </Link>
              </li>
              <li>
                <Link
                  to="/services/emergency-care"
                  className="transition hover:pl-2 hover:text-[#43A5F5]"
                >
                  Emergency Care
                </Link>
              </li>
            </ul>

            <Link
              to="/services"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#43A5F5] hover:text-white transition"
            >
              Explore All Services <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-7 text-lg font-semibold">
              Get In Touch
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">
                <MapPin size={19} className="mt-1 shrink-0 text-[#43A5F5]" />
                <p className="text-sm leading-6 text-gray-400">
                  Your Clinic Address,<br />
                  Your City, Pakistan
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-[#43A5F5]" />
                <a href="tel:+923000000000" className="text-sm text-gray-400 hover:text-white transition">
                  +92 300 0000000
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-[#43A5F5]" />
                <a href="mailto:info@carepointclinic.com" className="break-all text-sm text-gray-400 hover:text-white transition">
                  info@carepointclinic.com
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Clock size={19} className="mt-1 shrink-0 text-[#43A5F5]" />
                <p className="text-sm leading-6 text-gray-400">
                  Mon - Sat: 9:00 AM - 8:00 PM<br />
                  Sunday: Closed
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Appointment Banner */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-7 sm:flex-row sm:p-9">
          <div>
            <h3 className="text-xl font-bold sm:text-2xl">
              Your Health Matters to Us.
            </h3>
            <p className="mt-2 text-sm text-gray-400">
              Take the first step towards a healthier life.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1675C5] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0F5E9E]"
          >
            Book Appointment <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1450px] flex-col items-center justify-between gap-3 px-6 py-6 text-center sm:flex-row sm:px-10 lg:px-16">

          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} CarePoint Clinic. All Rights Reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-gray-400">
            Made with <Heart size={13} className="fill-[#1675C5] text-[#1675C5]" /> for Better Healthcare
          </p>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
