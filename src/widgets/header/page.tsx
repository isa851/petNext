"use client";

import Link from "next/link";
import { User, ShoppingCart, Search,ChevronDown  } from "@deemlol/next-icons";

export default function Header() {
  return (
    <header className="w-full py-4">
      <div className="container">
        <div className="flex justify-between items-center h-[68px] gap-6">

          <h1 className="text-[#000000] text-[32px] font-extrabold tracking-tight whitespace-nowrap font-sans cursor-pointer">
           <Link href="/">SHOP.CO</Link>
          </h1>

          <nav className="hidden md:flex items-center gap-8 text-[15px] font-normal text-black whitespace-nowrap">
            <Link href="/" className="flex items-center gap-1 hover:opacity-60 transition-opacity">
              Shop <span className="text-[10px]"><ChevronDown size={20} /></span>
            </Link>
            <Link href="/" className="hover:opacity-60 transition-opacity">On Sale</Link>
            <Link href="/" className="hover:opacity-60 transition-opacity">New Arrivals</Link>
            <Link href="/" className="hover:opacity-60 transition-opacity">Brands</Link>
          </nav>

          <div className="flex-1 max-w-[550px]">
            <div className="flex items-center gap-2 bg-[#F0F0F0] rounded-full px-4 py-2">
              <Search size={18} className="text-[#999] flex-shrink-0" />
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full h-[38px] bg-transparent text-[14px] text-[#333] placeholder:text-[#999] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 text-black">
            <button className="hover:opacity-60 transition-opacity">
              <ShoppingCart size={22} />
            </button>
            <button className="hover:opacity-60 transition-opacity">
              <User size={22} />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}