"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white font-bold text-lg font-display shadow-sm group-hover:bg-brand-800 transition-colors">
            P
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-gray-900 font-display">PromptCraft</div>
            <div className="text-xs text-brand-600">حرفة الأوامر</div>
          </div>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/gallery" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">المعرض</Link>
          <Link href="/blog"    className="text-sm text-gray-600 hover:text-gray-900 transition-colors">المدونة</Link>
          <Link href="/services" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">الخدمات</Link>
          <Link href="/dashboard"
            className="text-sm px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-800 transition-colors font-medium">
            الداشبورد
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden p-2 text-gray-600" onClick={() => setOpen(!open)} aria-label="القائمة">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4">
          <Link href="/gallery"  className="text-sm text-gray-700" onClick={() => setOpen(false)}>المعرض</Link>
          <Link href="/blog"     className="text-sm text-gray-700" onClick={() => setOpen(false)}>المدونة</Link>
          <Link href="/services" className="text-sm text-gray-700" onClick={() => setOpen(false)}>الخدمات</Link>
          <Link href="/dashboard" className="text-sm font-medium text-brand-600" onClick={() => setOpen(false)}>الداشبورد</Link>
        </div>
      )}
    </header>
  );
}
