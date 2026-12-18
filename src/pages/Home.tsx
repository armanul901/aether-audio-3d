import { useMemo, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Cpu,
  Layers,
  MessageSquareQuote,
  Radio,
  ShieldCheck,
  Sliders,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  audioCatalog,
  audioReviews,
  type AudioProduct,
} from '../data/audioProducts';
import Audio3DViewer from '../components/Audio3DViewer';

type CategoryFilter = 'All' | AudioProduct['category'];
type ActiveTab = 'all' | 'catalog' | 'reviews';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [activeTab, setActiveTab] = useState<ActiveTab>('all');
  const [bundleQty, setBundleQty] = useState<number>(1);
  const [includeBalCable, setIncludeBalCable] = useState<boolean>(true);

  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    region: '',
    modelName: audioCatalog[0].name,
    specNote: 'Crimson Carbon + Neon Magenta (Hybrid ANC)',
  });
  const [submitted, setSubmitted] = useState(false);

  const categories: CategoryFilter[] = [
    'All',
    'Flagship Wireless',
    'Room Acoustics',
    'Desktop DAC',
    'Studio Monitors',
  ];

  const filteredCatalog = useMemo(() => {
    if (selectedCategory === 'All') return audioCatalog;
    return audioCatalog.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeBasePrice = useMemo(() => {
    const found = audioCatalog.find((p) => p.name === formState.modelName);
    return found ? found.price : audioCatalog[0].price;
  }, [formState.modelName]);

  const estimatedTotal =
    activeBasePrice * bundleQty + (includeBalCable ? 89 : 0);

  const handleSelectConfig = (product: AudioProduct, finishSummary: string) => {
    setFormState((prev) => ({
      ...prev,
      modelName: product.name,
      specNote: finishSummary,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formState.fullName.trim() || !formState.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-fuchsia-500 selection:text-white">
      {/* ১. HERO SECTION (Crimson / Violet / Sky — আগের সাইটগুলোর সাথে একদম আলাদা) */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 bg-gradient-to-br from-rose-950/80 via-slate-950 to-indigo-950/85 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-200 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Reference Acoustics &amp; Halo 3D Lab</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
                Sound sculpted in{' '}
                <span className="bg-gradient-to-r from-rose-400 via-fuchsia-400 to-sky-400 bg-clip-text text-transparent">
                  crimson alloy
                </span>{' '}
                &amp; 3D.
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Six reference instruments across wireless, planar, studio monitors, and
                R2R DACs. Switch views below to browse all 6 units, read lab reviews,
                or lock your Batch 04 allocation.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#studio-3d"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-bold text-white bg-gradient-to-r from-rose-500 via-fuchsia-500 to-sky-500 hover:brightness-110 transition shadow-lg"
                >
                  <Box className="w-4 h-4" />
                  <span>Open 3D Halo Lab</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveTab('catalog')}
                  className="px-5 py-3.5 rounded-full text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 transition cursor-pointer"
                >
                  View All 6 Units
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('reviews')}
                  className="px-5 py-3.5 rounded-full text-sm font-semibold text-fuchsia-200 bg-fuchsia-500/15 hover:bg-fuchsia-500/25 border border-fuchsia-400/30 transition cursor-pointer"
                >
                  Engineer Reviews
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-xl">
                <div className="flex items-start gap-2.5">
                  <Cpu className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-white">32-bit DSP</p>
                    <p className="text-xs text-slate-400">Zero-latency routing</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Radio className="w-5 h-5 text-fuchsia-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-white">Lossless Link</p>
                    <p className="text-xs text-slate-400">USB-C &amp; aptX Lossless</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-white">5-Year Lab Care</p>
                    <p className="text-xs text-slate-400">Modular drivers</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl overflow-hidden bg-slate-900 border border-fuchsia-500/25 shadow-2xl">
                <img
                  src={audioCatalog[4].imageUrl}
                  alt={audioCatalog[4].name}
                  className="w-full h-[360px] sm:h-[420px] object-cover"
                />
                <div className="p-5 bg-gradient-to-r from-slate-900 via-rose-950/50 to-indigo-950 border-t border-white/10 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-fuchsia-300">
                      Planar Spotlight
                    </p>
                    <p className="text-base font-bold text-white mt-0.5">
                      {audioCatalog[4].name}
                    </p>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-sky-400/20 text-sky-200 border border-sky-400/40">
                    ${audioCatalog[4].price}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ২. 3D HALO LAB */}
      <Audio3DViewer onSelectConfig={handleSelectConfig} />

      {/* ৩. VIEW SWITCHER BAR (সব পেজ/ভিউ একসাথে বা আলাদা করে দেখার জন্য) */}
      <div className="bg-slate-900/95 border-y border-white/10 sticky top-16 z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Layers className="w-4 h-4 text-fuchsia-400" />
            <span>Lab View:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: 'Full Showcase' },
                { id: 'catalog', label: '6 Products Only' },
                { id: 'reviews', label: 'Reviews & Matrix' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-fuchsia-500 text-white'
                    : 'bg-white/10 text-slate-300 hover:bg-white/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ৪. ৬-প্রোডাক্ট ক্যাটালগ */}
      {(activeTab === 'all' || activeTab === 'catalog') && (
        <section id="hardware" className="py-20 bg-slate-900 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-300 mb-2">
                  <Sliders className="w-4 h-4" />
                  <span>Complete 6-Unit Lineup</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  Hardware &amp; studio instruments
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                        active
                          ? 'bg-gradient-to-r from-rose-500 to-sky-500 text-white shadow'
                          : 'bg-white/10 text-slate-200 hover:bg-white/20 border border-white/10'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredCatalog.map((item) => (
                <article
                  key={item.id}
                  className="group rounded-2xl bg-slate-950/90 border border-white/10 overflow-hidden hover:border-fuchsia-400/60 transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-52 overflow-hidden bg-slate-800">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-slate-950/85 text-sky-300 border border-white/15">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-lg font-bold text-white group-hover:text-rose-300 transition-colors">
                          {item.name}
                        </h3>
                        <span className="text-sm font-extrabold text-fuchsia-300 shrink-0">
                          ${item.price}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">
                        {item.driverSpec} • {item.batteryOrPower}
                      </p>
                      <p className="text-sm text-slate-300 pt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                      <a
                        href="#studio-3d"
                        className="text-xs font-semibold text-sky-300 hover:underline"
                      >
                        Test in 3D Lab
                      </a>
                      <a
                        href="#preorder"
                        onClick={() =>
                          setFormState((prev) => ({ ...prev, modelName: item.name }))
                        }
                        className="inline-flex items-center gap-1 text-xs font-bold text-white hover:text-fuchsia-300 transition"
                      >
                        <span>Reserve</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ৫. SPEC MATRIX & REVIEWS */}
      {(activeTab === 'all' || activeTab === 'reviews') && (
        <section id="compare" className="py-20 bg-slate-950 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
                Spec Matrix
              </span>
              <h2 className="text-3xl font-bold text-white mt-1.5 mb-6">
                All 6 instruments compared
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-900/60">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-slate-300 border-b border-white/10">
                    <tr>
                      <th className="py-3.5 px-5 font-semibold">Model</th>
                      <th className="py-3.5 px-5 font-semibold">Driver / Array</th>
                      <th className="py-3.5 px-5 font-semibold">Power</th>
                      <th className="py-3.5 px-5 font-semibold">Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {audioCatalog.map((item) => (
                      <tr key={item.id} className="hover:bg-white/5 transition">
                        <td className="py-4 px-5 font-bold text-white">{item.name}</td>
                        <td className="py-4 px-5 text-sky-300">{item.driverSpec}</td>
                        <td className="py-4 px-5 text-slate-300">{item.batteryOrPower}</td>
                        <td className="py-4 px-5 font-extrabold text-rose-300">
                          ${item.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-fuchsia-300 mb-2">
                <MessageSquareQuote className="w-4 h-4" />
                <span>Verified Studio Notes</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {audioReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-2xl bg-slate-900/80 border border-white/10 p-6 space-y-4"
                  >
                    <div className="flex gap-1 text-rose-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-rose-400" />
                      ))}
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed">“{rev.quote}”</p>
                    <div className="pt-3 border-t border-white/10">
                      <p className="text-sm font-bold text-white">{rev.name}</p>
                      <p className="text-xs text-slate-400">
                        {rev.role} • {rev.product}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ৬. PRE-ORDER + BUNDLE CALCULATOR */}
      <section id="preorder" className="py-20 bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-950 border border-fuchsia-500/25 p-7 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Reserve Batch 04 allocation
              </h2>
              <p className="text-sm text-slate-300 mt-1.5 mb-6">
                Your 3D chassis finish and DSP profile carry over automatically.
              </p>

              {submitted ? (
                <div className="rounded-2xl bg-emerald-950/70 border border-emerald-500/40 p-6 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h3 className="text-lg font-bold text-white">Reservation Logged</h3>
                  <p className="text-sm text-emerald-200">
                    Thanks, {formState.fullName}! Saved {formState.modelName} ({formState.specNote}).
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-3 px-4 py-2 rounded-full text-xs font-bold bg-fuchsia-500 text-white cursor-pointer"
                  >
                    Reserve Another Unit
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={formState.fullName}
                      onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                      placeholder="Full Name *"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/15 text-sm text-white focus:border-fuchsia-400 focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="Email Address *"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/15 text-sm text-white focus:border-fuchsia-400 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <select
                      value={formState.modelName}
                      onChange={(e) => setFormState({ ...formState, modelName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/15 text-sm text-white focus:border-fuchsia-400 focus:outline-none"
                    >
                      {audioCatalog.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name} (${p.price})
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={formState.region}
                      onChange={(e) => setFormState({ ...formState, region: e.target.value })}
                      placeholder="Shipping Country"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/15 text-sm text-white focus:border-fuchsia-400 focus:outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    value={formState.specNote}
                    onChange={(e) => setFormState({ ...formState, specNote: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/15 text-sm text-white focus:border-fuchsia-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-rose-500 via-fuchsia-500 to-sky-500 hover:brightness-110 transition shadow-lg cursor-pointer"
                  >
                    Lock Pre-Order Allocation
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-slate-900/90 border border-white/10 p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                  Live Allocation Quote
                </p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">Units</span>
                  <span className="font-bold text-white">{bundleQty}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={4}
                  value={bundleQty}
                  onChange={(e) => setBundleQty(Number(e.target.value))}
                  className="w-full accent-fuchsia-500 cursor-pointer"
                />
                <label className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeBalCable}
                    onChange={(e) => setIncludeBalCable(e.target.checked)}
                    className="accent-rose-500"
                  />
                  <span>Add OFC Balanced Cable (+$89)</span>
                </label>
              </div>
              <div className="pt-4 border-t border-white/10">
                <p className="text-xs text-slate-400">Estimated Total</p>
                <p className="text-3xl font-extrabold text-white">
                  ${estimatedTotal.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}