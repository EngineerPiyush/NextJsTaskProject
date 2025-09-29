"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="w-full bg-[#080808] sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(true)}>
            <Menu size={25} className="text-white/80" />
          </button>
          <span className="text-white tracking-[0.9em] text-lg">TANN TRIM</span>
        </div>
        <div className="flex items-center gap-4">
          <button aria-label="Search" className="hidden sm:inline-flex group">
            <Image src="/icons/search.svg" alt="Search" width={20} height={20}
              className="w-5 h-5 opacity-70 group-hover:opacity-100 transition" />
          </button>
          <button aria-label="Account" className="hidden sm:inline-flex group">
            <Image src="/icons/user.svg" alt="User" width={20} height={20}
              className="w-5 h-5 opacity-70 group-hover:opacity-100 transition" />
          </button>
          <button aria-label="Wishlist" className="hidden sm:inline-flex group">
            <Image src="/icons/bookmark.svg" alt="Wishlist" width={20} height={20}
              className="w-5 h-5 opacity-70 group-hover:opacity-100 transition" />
          </button>
          <button aria-label="Cart" className="group">
            <Image src="/icons/bag.svg" alt="Bag" width={20} height={20}
              className="w-5 h-5 opacity-70 group-hover:opacity-100 transition" />
          </button>
        </div>
      </div>

      {/* Second row: desktop navigation (own line, no divider) */}
      <div className="hidden md:block">
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-center gap-8 py-3 text-sm text-white/70">
            <a className="hover:text-white" href="#">Bags</a>
            <a className="hover:text-white" href="#">Travel</a>
            <a className="hover:text-white" href="#">Accessories</a>
            <a className="hover:text-white" href="#">Gifting</a>
            <a className="hover:text-white" href="#">Jewellery</a>
          </nav>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <div className="ml-0 mr-auto h-full w-72 bg-[#0B0B0B] border-r border-white/10 p-4 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-white tracking-[0.35em] text-base">MENU</span>
              <button aria-label="Close" className="text-white/80" onClick={() => setOpen(false)}><X /></button>
            </div>
            <nav className="flex flex-col gap-3 text-white/80">
              <a className="hover:text-white" href="#">Bags</a>
              <a className="hover:text-white" href="#">Travel</a>
              <a className="hover:text-white" href="#">Accessories</a>
              <a className="hover:text-white" href="#">Gifting</a>
              <a className="hover:text-white" href="#">Jewellery</a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
