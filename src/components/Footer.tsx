import { useState, type FormEvent } from 'react';
import { Headphones, ArrowUp, Check, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  // নিউজলেটার সাবস্ক্রিপশন স্টেট
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail('');
  };

  // পেজের একদম উপরে স্মুথ স্ক্রল
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* ব্র্যান্ড তথ্য */}
          <div className="lg:col-span-5 space-y-3">
            <a
              href="#"
              className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-white"
            >
              <span className="w-9 h-9 rounded-xl bg-gradient-to-r from-rose-500 via-fuchsia-500 to-sky-500 text-white flex items-center justify-center shadow">
                <Headphones className="w-5 h-5" />
              </span>
              <span>
                Aether<span className="text-fuchsia-400">.</span>
              </span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Reference headphones, room-calibrated pillars, and desktop R2R converters
              designed for focused listening.
            </p>
            <p className="inline-flex items-center gap-2 text-xs text-slate-400 pt-1">
              <MapPin className="w-4 h-4 text-fuchsia-400 shrink-0" />
              <span>Acoustic Lab • San Francisco, CA &amp; Berlin</span>
            </p>
          </div>

          {/* নেভিগেশন */}
          <div className="lg:col-span-3 space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#studio-3d" className="hover:text-sky-300 transition">
                  3D Halo Lab
                </a>
              </li>
              <li>
                <a href="#hardware" className="hover:text-sky-300 transition">
                  Hardware Lineup
                </a>
              </li>
              <li>
                <a href="#compare" className="hover:text-sky-300 transition">
                  Spec Matrix
                </a>
              </li>
              <li>
                <a href="#preorder" className="hover:text-sky-300 transition">
                  Batch 04 Pre-Order
                </a>
              </li>
            </ul>
          </div>

          {/* ফার্মওয়্যার ও ড্রপ আপডেট */}
          <div className="lg:col-span-4 space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Firmware &amp; Batch Alerts
            </h3>
            {joined ? (
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-semibold">
                <Check className="w-4 h-4" />
                <span>Subscribed to Aether Lab dispatches.</span>
              </div>
            ) : (
              <form onSubmit={handleJoin} className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-900 border border-white/15 text-sm text-white placeholder:text-slate-500 focus:border-fuchsia-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-rose-500 via-fuchsia-500 to-sky-500 text-white hover:brightness-110 transition cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Aether Audio Lab. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-sky-300 transition cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}