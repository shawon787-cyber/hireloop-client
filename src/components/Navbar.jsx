"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-[#111111] p-4">
      <div className="max-w-7xl mx-auto">
        <div className="h-[72px] flex items-center justify-between">

          {/* Left Side Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>

            <div className="leading-none">
              <h1 className="text-white text-sm font-semibold">
                Programming
              </h1>
              <p className="text-white text-sm">Hero</p>
            </div>
          </Link>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-10 border border-white/10 rounded-2xl  p-4">

            {/* Desktop Menu */}
            <div className="flex items-center gap-8">
              <Link
                href="#"
                className="text-gray-300 hover:text-white text-sm transition"
              >
                Browse Jobs
              </Link>

              <Link
                href="#"
                className="text-gray-300 hover:text-white text-sm transition"
              >
                Company
              </Link>

              <Link
                href="#"
                className="text-gray-300 hover:text-white text-sm transition border-r border-white/20 pr-8"
              >
                Pricing
              </Link>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-4">
              <Link
                href="#"
                className="text-indigo-400 hover:text-indigo-300 text-sm font-medium"
              >
                Sign In
              </Link>

              <button className="bg-white text-black px-5 py-2 rounded-xl text-sm font-medium hover:bg-gray-200 transition">
                Get Started
              </button>
            </div>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-3 bg-[#111111] border border-white/10 rounded-2xl p-5 flex flex-col gap-5">
            <Link
              href="#"
              className="text-gray-300 hover:text-white text-sm"
            >
              Browse Jobs
            </Link>

            <Link
              href="#"
              className="text-gray-300 hover:text-white text-sm"
            >
              Company
            </Link>

            <Link
              href="#"
              className="text-gray-300 hover:text-white text-sm"
            >
              Pricing
            </Link>

            <Link
              href="#"
              className="text-indigo-400 hover:text-indigo-300 text-sm font-medium"
            >
              Sign In
            </Link>

            <button className="bg-white text-black py-2 rounded-xl text-sm font-medium">
              Get Started
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;