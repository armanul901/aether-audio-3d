import { useState } from 'react';
// মেনু, ব্র্যান্ড ও অ্যাকশন আইকন
import { Menu, X, Headphones, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  // মোবাইল মেনু খোলা/বন্ধ রাখার স্টেট
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // সেকশন নেভিগেশন লিংক
  const navLinks = [
    { label: '3D Halo Lab', href: '#studio-3d' },
    { label: 'Hardware', href: '#hardware' },
    { label: 'Compare', href: '#compare' },
    { label: 'Pre-Order', href: '#preorder' },
  ];

  return (
    // ডার্ক-গ্লাস স্টিকি নেভিগেশন বার (Crimson / Fuchsia / Sky থিম)
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          {/* ব্র্যান্ড লোগো */}
          <a
            href="#"
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white hover:text-rose-300 transition-colors"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-r from-rose-500 via-fuchsia-500 to-sky-500 text-white flex items-center justify-center shadow">
              <Headphones className="w-5 h-5" />
            </span>
            <span>
              Aether<span className="text-fuchsia-400">.</span>
            </span>
          </a>

          {/* ডেস্কটপ মেনু */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-sky-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* ডান পাশের CTA ও মোবাইল মেনু টগল */}
          <div className="flex items-center gap-3">
            <a
              href="#preorder"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-rose-500 via-fuchsia-500 to-sky-500 text-white hover:brightness-110 transition shadow"
            >
              <span>Reserve Batch 04</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10 transition cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* মোবাইল ড্রপডাউন মেনু */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-fuchsia-300 transition"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}