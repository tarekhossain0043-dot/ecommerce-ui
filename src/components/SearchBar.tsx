import { Filter, Search } from "lucide-react";
import React from "react";

function SearchBar() {
  return (
    <div className="flex-1 flex items-center gap-2 relative">
      <Search className="w-4 h-4 absolute top-1/2 left-3 transform -translate-y-1/2 text-slate-400 cursor-pointer" />
      <Filter className="w-4 h-4 absolute top-1/2 right-3 transform -translate-y-1/2 text-slate-400 cursor-pointer" />
      <input
        type="text"
        className="border-none outline-none focus:ring-1 ring-slate-400 cursor-pointer transition-all duration-300 ease-in-out pl-10 pr-8 w-full flex-1 py-2 rounded-3xl leading-0 bg-slate-100 shadow-sm shadow-slate-100 text-slate-500 normal-case tracking-wide"
        placeholder="search anything..."
      />
    </div>
  );
}

export default SearchBar;
