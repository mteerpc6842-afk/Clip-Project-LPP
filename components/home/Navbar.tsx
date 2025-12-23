"use client";

import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex flex-row justify-between items-center px-10 py-3 w-full 
  bg-white/70 backdrop-blur-md border-b border-white/30 
  shadow-md text-gray-800 sticky top-0 z-[9999999]">
      {/* Left Section - Logo and Title */}
      <div className="flex flex-row items-center gap-3">
        <Image
          src="/img/as.png"
          alt="Logo"
          width={35}
          height={35}
          className="rounded-full hover:scale-105 transition-transform duration-300"
        />
        <div className="flex flex-col leading-tight">
          <Link href="/" className="text-sm md:text-base font-bold tracking-tight">
            CLIP - Purchase History Tool
          </Link>
          <p className="text-xs md:text-sm text-gray-600 font-medium">
            Government of India
          </p>
        </div>
      </div>

      {/* Center Section - Navigation Links */}
      <div className="hidden md:flex flex-row gap-6 text-sm font-semibold pr-20">
        {[
          { name: "Insert Records", href: "/insert" },
          { name: "Search Records", href: "/search" },
          { name: "About", href: "/#about" },
        ].map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="relative group hover:text-blue-600 transition-colors duration-300"
          >
            {link.name}
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-600 group-hover:w-full transition-all duration-300"></span>
          </a>
        ))}
      </div>

      {/* Right Section - Simple Greeting */}
      <div className="flex items-center gap-2 font-semibold text-sm">
        <Image
          src="/img/avatar.png"
          alt="Avatar"
          width={42}
          height={42}
          className="rounded-full border border-gray-300 hover:scale-105 transition-transform duration-300"
        />
        <span>Hello DJM!!</span>
      </div>
    </nav>
  );
}