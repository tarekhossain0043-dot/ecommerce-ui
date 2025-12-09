import Image from "next/image";
import Link from "next/link";
import React from "react";
import SearchBar from "./SearchBar";
import { Bell, Home, ShoppingCart } from "lucide-react";

function Navbar() {
  return (
    <nav className="flex items-center justify-between gap-5 border-b border-slate-200 py-2">
      {/* Left */}
      <div>
        <Link href="/" className="flex items-center gap-1">
          <Image
            src="/logo.png"
            alt="logo"
            width={36}
            height={36}
            className="w-6 h-6 md:w-9 md:h-9 cursor-pointer transition-all duration-300"
          />
          <p className="hidden md:block uppercase text-sm font-bold tracking-wider">
            trendlama.
          </p>
        </Link>
      </div>
      {/* Right */}
      <div className="flex items-center gap-3">
        <div className="flex-1 max-w-md">
          <SearchBar />
        </div>
        <div className="flex items-center cursor-pointer justify-end gap-5 pl-5">
          <div className="w-10 h-10 bg-slate-50 flex items-center justify-center hover:bg-slate-100 rounded-full hover:ring-1 ring-purple-200">
            <Link href="/">
              <Home className="w-4 h-4 text-slate-400" />
            </Link>
          </div>
          <div className="w-10 h-10 bg-slate-50 relative flex items-center justify-center hover:bg-slate-100 rounded-full hover:ring-1 ring-purple-200">
            <Bell className="w-4 h-4 text-slate-400 cursor-pointer" />
            <span className="absolute -top-2 right-0 w-5 h-5 rounded-full ring-slate-500 flex items-center justify-center text-xs text-center bg-slate-200 font-light">
              1
            </span>
          </div>
          <div className="w-10 h-10 bg-slate-50 relative flex items-center justify-center hover:bg-slate-100 rounded-full hover:ring-1 ring-purple-200">
            <ShoppingCart className="w-4 h-4 text-slate-400 cursor-pointer" />
            <span className="absolute -top-2 right-0 w-5 h-5 rounded-full ring-slate-500 flex items-center justify-center text-xs text-center bg-slate-200 font-light">
              1
            </span>
          </div>
          <Link
            href="/sign-in"
            className="capitalize text-slate-500 hover:text-slate-600 transition-all duration-500 ease-in-out"
          >
            login
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
