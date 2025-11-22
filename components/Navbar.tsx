"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed w-full z-50 top-0 left-0 border-b border-gray-200/60 bg-white/80 backdrop-blur-md">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-14 w-14 flex items-center justify-center">
            <span
              aria-hidden
              className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400 via-violet-500 to-amber-400 opacity-70 blur-lg transition duration-300 group-hover:opacity-100"
            />
            <span
              aria-hidden
              className="absolute inset-0 rounded-2xl border border-cyan-200/50 opacity-40 transition duration-300 group-hover:opacity-80"
              style={{ boxShadow: "0 0 25px rgba(59,130,246,0.35), 0 0 45px rgba(59,130,246,0.2)" }}
            />
            <span
              aria-hidden
              className="absolute inset-[2px] rounded-2xl border border-white/30 bg-slate-900/60 shadow-[0_0_16px_rgba(14,165,233,0.35)]"
            />
            <img
              src="/sparkcreative.png"
              alt="Creative Spark Apps logo"
              className="relative z-10 h-10 w-10 object-contain drop-shadow-[0_0_8px_rgba(103,232,249,0.65)]"
            />
          </div>
          <span className="self-center text-xl font-semibold whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">
            Creative Spark
          </span>
        </Link>
        <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse items-center">
          <button
            type="button"
            className="hidden md:inline-flex text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2"
            onClick={closeMenu}
          >
            Get Started
          </button>
          <button
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
            aria-controls="navbar-sticky"
            aria-expanded={isOpen}
            onClick={toggleMenu}
          >
            <span className="sr-only">Toggle main menu</span>
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        <div
          className={`items-center justify-between w-full md:flex md:w-auto md:order-1 ${isOpen ? "flex" : "hidden"}`}
          id="navbar-sticky"
        >
          <ul className="flex flex-col w-full md:w-auto px-4 py-4 md:p-0 mt-4 font-medium border border-gray-100 rounded-2xl bg-white/90 shadow-lg md:shadow-none md:rounded-none md:border-0 md:bg-transparent md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0">
            <li>
              <Link
                href="#"
                onClick={closeMenu}
                className="block py-2 px-3 text-white bg-blue-700 rounded md:bg-transparent md:text-blue-700 md:p-0"
                aria-current="page"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="#features"
                onClick={closeMenu}
                className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0"
              >
                Features
              </Link>
            </li>
            <li>
              <Link
                href="#showcase"
                onClick={closeMenu}
                className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0"
              >
                Apps
              </Link>
            </li>
            <li>
              <Link
                href="#contact"
                onClick={closeMenu}
                className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0"
              >
                Contact
              </Link>
            </li>
            <li className="md:hidden">
              <button
                onClick={closeMenu}
                className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-blue-700 px-5 py-2 text-sm font-semibold text-white shadow-md"
              >
                Get Started
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
