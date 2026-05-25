"use client";

import Link from "next/link";

import {
  LogoFacebook,
  LogoLinkedin,
} from "@gravity-ui/icons";

import { FaPinterestP } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">

        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* Left Section */}
          <div className="space-y-6 lg:col-span-2">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
                <span className="text-white font-bold text-sm">P</span>
              </div>

              <div className="leading-none">
                <h1 className="text-sm font-semibold text-white">
                  Programming
                </h1>

                <p className="text-sm text-gray-300">
                  Hero
                </p>
              </div>
            </Link>

            {/* Description */}
            <p className="text-sm text-gray-400 leading-7 max-w-xs">
              The AI-native career platform. Built for people who
              take their work seriously.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3">

              {/* Facebook */}
              <Link
                href="#"
                className="w-9 h-9 rounded-md bg-white/10 hover:bg-violet-600 transition duration-300 flex items-center justify-center"
              >
                <LogoFacebook className="w-4 h-4" />
              </Link>

              {/* Pinterest */}
              <Link
                href="#"
                className="w-9 h-9 rounded-md bg-violet-600 hover:bg-violet-500 transition duration-300 flex items-center justify-center"
              >
                <FaPinterestP className="w-4 h-4" />
              </Link>

              {/* Linkedin */}
              <Link
                href="#"
                className="w-9 h-9 rounded-md bg-white/10 hover:bg-violet-600 transition duration-300 flex items-center justify-center"
              >
                <LogoLinkedin className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold mb-5 text-violet-400">
              Product
            </h3>

            <div className="flex flex-col gap-4">
              <Link href="#" className="text-sm text-gray-400 hover:text-white transition">
                Job discovery
              </Link>

              <Link href="#" className="text-sm text-gray-400 hover:text-white transition">
                Worker AI
              </Link>

              <Link href="#" className="text-sm text-gray-400 hover:text-white transition">
                Companies
              </Link>

              <Link href="#" className="text-sm text-gray-400 hover:text-white transition">
                Salary data
              </Link>
            </div>
          </div>

          {/* Navigations */}
          <div>
            <h3 className="text-sm font-semibold mb-5 text-violet-400">
              Navigations
            </h3>

            <div className="flex flex-col gap-4">
              <Link href="#" className="text-sm text-gray-400 hover:text-white transition">
                Help center
              </Link>

              <Link href="#" className="text-sm text-gray-400 hover:text-white transition">
                Career library
              </Link>

              <Link href="#" className="text-sm text-gray-400 hover:text-white transition">
                Contact
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold mb-5 text-violet-400">
              Resources
            </h3>

            <div className="flex flex-col gap-4">
              <Link href="#" className="text-sm text-gray-400 hover:text-white transition">
                Brand Guideline
              </Link>

              <Link href="#" className="text-sm text-gray-400 hover:text-white transition">
                Newsroom
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 mt-14 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-sm text-gray-500 text-center md:text-left">
            Copyright 2024 — Programming Hero
          </p>

          <div className="flex items-center gap-5 text-sm text-gray-500">
            <Link href="#" className="hover:text-white transition">
              Terms & Policy
            </Link>

            <Link href="#" className="hover:text-white transition">
              Privacy Guideline
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;