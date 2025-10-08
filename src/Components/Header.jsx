import React from "react";
import { Bell, Plus, Search, Moon, Menu } from "lucide-react";

const Header = () => {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-20 py-3 bg-black text-white">
      <div className="flex items-center gap-3">
        <button className="block sm:hidden p-2 rounded-xl border border-gray-700">
          <Menu size={20} />
        </button>


        <button className="block sm:hidden p-2 rounded-xl border border-gray-700">
          <Search size={18} />
        </button>
      </div>

      <div className="hidden sm:flex items-center bg-transparent border border-gray-700 px-4 py-2 rounded-xl w-full sm:w-1/2 md:w-1/3">
        <Search className="w-4 h-4 text-gray-500 mr-2" />
        <input
          type="text"
          placeholder="Search"
          className="w-full text-sm text-gray-300 bg-transparent outline-none"
        />
      </div>

      <div className="flex items-center gap-3">

        <button className="hidden sm:flex w-10 h-10 bg-transparent border border-gray-700 rounded-xl items-center justify-center">
          <Plus />
        </button>

        <div className="w-10 h-10 bg-transparent border border-gray-700 rounded-xl flex items-center justify-center">
          🧑‍🦱
        </div>

        
        <button className="w-10 h-10 bg-transparent border border-gray-700 rounded-xl flex items-center justify-center">
          <Moon />
        </button>

  
        <button className="w-10 h-10 bg-transparent border border-gray-700 rounded-xl flex items-center justify-center">
          <Bell />
        </button>
      </div>
    </header>
  );
};

export default Header;
