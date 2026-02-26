import React, { useState, useEffect } from "react";
import { Menu, X, Zap, ArrowRight, Sun, Moon } from "lucide-react";

const FORM_LINK = "https://forms.gle/DPqUuF4ide9utPGj8";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  // Theme Helpers
  const textColor = isDark ? "text-white" : "text-gray-900";
  const bgColor = isDark ? "bg-gray-950" : "bg-slate-50";
  const navBg = isDark ? "bg-gray-900/90" : "bg-white/90";

  const outlineColor = isDark
    ? "border-gray-700 shadow-[0_0_15px_rgba(255,255,255,0.05)]"
    : "border-gray-200 shadow-sm";

  return (
    <div className={`${bgColor} transition-colors duration-500 font-sans`}>
      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute top-[-5%] left-[-5%] w-[30%] h-[30%] rounded-full bg-orange-500/10 blur-[100px] transition-opacity duration-1000 ${
            isDark ? "opacity-40" : "opacity-20"
          }`}
        ></div>
      </div>

      {/* Navbar */}
      <nav
        className={`fixed w-full z-[100] transition-all duration-500 px-4 md:px-10 ${
          scrolled ? "top-6" : "top-4"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto transition-all duration-500 rounded-2xl border-2 ${outlineColor} ${navBg} backdrop-blur-md py-3 px-6`}
        >
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center group cursor-pointer">
              <div className=" rounded-full  overflow-hidden">
                <img className="h-[40px] w-[40px] object-contain mix-blend- opacity-95" src="/Dikota-logo.jpg" alt="" />
              </div>

              <span
                className={`ml-3 font-bold text-2xl tracking-tighter ${textColor}`}
              >
                Dikota<span className="text-orange-500">.</span>
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6">
              <div
                className={`flex items-center space-x-1 border-r pr-6 ${
                  isDark ? "border-gray-700" : "border-gray-200"
                }`}
              >
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-all hover:bg-orange-500/10 hover:text-orange-500 ${
                      isDark ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              {/* Right Buttons */}
              <div className="flex items-center space-x-4">
                {/* Theme Toggle */}
                {/* <button
                  onClick={() => setIsDark(!isDark)}
                  className={`p-2 rounded-full border transition-all hover:scale-110 ${
                    isDark
                      ? "bg-gray-800 border-gray-700 text-orange-400"
                      : "bg-white border-gray-200 text-gray-500"
                  }`}
                >
                  {isDark ? <Sun size={18} /> : <Moon size={18} />}
                </button> */}

                {/* Join Now Button */}
                <a
                  href={FORM_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${
                    isDark ? "bg-orange-500" : "bg-gray-900"
                  } text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:opacity-90 transition-all flex items-center gap-2 shadow-lg shadow-orange-500/20`}
                >
                  Join Now <ArrowRight size={14} />
                </a>
              </div>
            </div>

            {/* Mobile Buttons */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setIsDark(!isDark)}
                className={`p-2 ${textColor}`}
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 ${textColor}`}
              >
                {isOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <div
          className={`md:hidden absolute left-4 right-4 mt-3 transition-all duration-300 ${
            isOpen
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-5 pointer-events-none"
          }`}
        >
          <div
            className={`border-2 rounded-2xl p-6 shadow-2xl ${
              isDark
                ? "bg-gray-900 border-gray-700"
                : "bg-white border-gray-200"
            }`}
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-lg font-bold ${textColor}`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}

              {/* Mobile Join Button */}
              <a
                href={FORM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-orange-500 text-white py-3 rounded-xl font-bold text-center"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;