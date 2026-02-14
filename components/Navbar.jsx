"use client";

import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="w-full flex justify-between items-center px-8 py-4 border-b border-slate-700">
      <h1 className="text-xl font-bold text-blue-400">
        Yash.dev
      </h1>

      <div className="flex gap-6 text-gray-300">
        <Link href="#projects">Projects</Link>
        <Link href="#about">About</Link>
        <Link href="#contact">Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
