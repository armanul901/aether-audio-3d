// প্রতিটি অডিও ডিভাইসের TypeScript টাইপ
export interface AudioProduct {
  id: string;
  modelType: 'headphones' | 'pillar-speaker' | 'dac-hub';
  name: string;
  category: 'Flagship Wireless' | 'Room Acoustics' | 'Desktop DAC' | 'Studio Monitors';
  price: number;
  batteryOrPower: string;
  driverSpec: string;
  tagline: string;
  description: string;
  imageUrl: string;
}

// শেল/বডি কালার সোয়াচ (ক্রিমসন, কোবাল্ট, ভায়োলেট, ম্যাজেন্টা)
export interface ShellFinishOption {
  id: string;
  name: string;
  hex: string;
  roughness: number;
  metalness: number;
}

// অ্যাকসেন্ট রিং / গ্রিল অপশন
export interface AccentFinishOption {
  id: string;
  name: string;
  hex: string;
  metalness: number;
}

// সাউন্ড মোড প্রোফাইল
export interface AcousticMode {
  id: 'anc' | 'reference' | 'warm-bass';
  label: string;
  badge: string;
  freqNote: string;
  pulseSpeed: number;
}

// ৬টি অডিও প্রোডাক্ট (আগের ৩টার বদলে আরও বৈচিত্র্য)
export const audioCatalog: AudioProduct[] = [
  {
    id: 'aether-mk4-cans',
    modelType: 'headphones',
    name: 'Aether Studio Mk.IV',
    category: 'Flagship Wireless',
    price: 449,
    batteryOrPower: '48h ANC Battery',
    driverSpec: '45mm Beryllium Drivers',
    tagline: 'CNC-milled earcups with hybrid active noise cancellation',
    description:
      'Engineered for mastering rooms and long-haul flights, pairing lossless USB-C audio with zero-fatigue cushions.',
    imageUrl:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'monolith-tower-dsp',
    modelType: 'pillar-speaker',
    name: 'Monolith Acoustic Pillar',
    category: 'Room Acoustics',
    price: 890,
    batteryOrPower: '240W Class-D Amp',
    driverSpec: '360° Waveguide Array',
    tagline: 'Omnidirectional room-filling sound with machined rings',
    description:
      'Calibrates automatically to corner reflections and delivers tight sub-bass without harsh treble peaks.',
    imageUrl:
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'pulse-dac-dock',
    modelType: 'dac-hub',
    name: 'Pulse R2R Desk Hub',
    category: 'Desktop DAC',
    price: 360,
    batteryOrPower: 'Dual Balanced XLR',
    driverSpec: '32-bit / 768kHz Ladder',
    tagline: 'Tactile rotary volume dial with status halo',
    description:
      'Anchors a clean developer or producer desk with ultra-low noise floor and instant headphone/monitor switching.',
    imageUrl:
      'https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'kinetix-nearfield',
    modelType: 'pillar-speaker',
    name: 'Kinetix Nearfield Pair',
    category: 'Studio Monitors',
    price: 1120,
    batteryOrPower: '300W Bi-Amped',
    driverSpec: 'Ribbon Tweeter + Kevlar',
    tagline: 'Phase-coherent monitors for mixing & synth racks',
    description:
      'Pinpoint stereo imaging with rear waveguide ports and room-EQ dip switches.',
    imageUrl:
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'veloce-openback',
    modelType: 'headphones',
    name: 'Veloce Planar Open',
    category: 'Flagship Wireless',
    price: 679,
    batteryOrPower: 'Wired + Lossless Dongle',
    driverSpec: '92mm Planar Magnetic',
    tagline: 'Airy soundstage with ultra-thin diaphragm',
    description:
      'Built for late-night mastering sessions where width, micro-detail, and speed matter most.',
    imageUrl:
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'chroma-preamp',
    modelType: 'dac-hub',
    name: 'Chroma Tube Stage',
    category: 'Desktop DAC',
    price: 520,
    batteryOrPower: 'Class-A Hybrid',
    driverSpec: 'Dual 6SN7 + ESS Sabre',
    tagline: 'Harmonic warmth meets reference clarity',
    description:
      'Switchable tube buffer for vocals and acoustic sets, plus balanced 4.4mm Pentaconn output.',
    imageUrl:
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=1000&q=80',
  },
];

// শেল/বডি কালার (আগের অ্যাম্বার/স্টোন থেকে পুরোপুরি আলাদা)
export const shellFinishOptions: ShellFinishOption[] = [
  { id: 'crimson', name: 'Crimson Carbon', hex: '#881337', roughness: 0.34, metalness: 0.62 },
  { id: 'cobalt', name: 'Cobalt Alloy', hex: '#1e3a8a', roughness: 0.3, metalness: 0.72 },
  { id: 'violet', name: 'Ultra Violet', hex: '#4c1d95', roughness: 0.36, metalness: 0.6 },
  { id: 'graphite', name: 'Liquid Graphite', hex: '#1e1b2e', roughness: 0.28, metalness: 0.78 },
];

// অ্যাকসেন্ট রিং অপশন
export const accentFinishOptions: AccentFinishOption[] = [
  { id: 'magenta', name: 'Neon Magenta', hex: '#ec4899', metalness: 0.55 },
  { id: 'electric-blue', name: 'Electric Blue', hex: '#38bdf8', metalness: 0.65 },
  { id: 'rose-gold', name: 'Rose Gold', hex: '#fb7185', metalness: 0.82 },
  { id: 'lime-pulse', name: 'Acid Lime', hex: '#a3e635', metalness: 0.5 },
];

// লাইভ অ্যাকোস্টিক মোডসমূহ
export const acousticModes: AcousticMode[] = [
  {
    id: 'anc',
    label: 'Hybrid ANC',
    badge: '-42dB Isolation',
    freqNote: 'Adaptive low-end cancellation + crisp vocal clarity',
    pulseSpeed: 1.4,
  },
  {
    id: 'reference',
    label: 'Studio Flat',
    badge: 'Harman Target',
    freqNote: 'Uncolored transient response for mixing & coding',
    pulseSpeed: 2.2,
  },
  {
    id: 'warm-bass',
    label: 'Club Sub',
    badge: '+4.5dB Sub Shelf',
    freqNote: 'Punchy low-end extension with tight midrange',
    pulseSpeed: 3.1,
  },
];

// রিভিউ ডেটা (Reviews ট্যাবের জন্য)
export const audioReviews = [
  {
    id: 'r1',
    name: 'Nadia Kowalski',
    role: 'Mastering Engineer • Berlin',
    product: 'Veloce Planar Open',
    quote: 'Transient speed on drums is unreal, and the cobalt/magenta shell looks like lab gear.',
  },
  {
    id: 'r2',
    name: 'Tariq Al-Mansoor',
    role: 'Architect • Dubai',
    product: 'Monolith Acoustic Pillar',
    quote: 'Fills a double-height studio without boomy corners.',
  },
  {
    id: 'r3',
    name: 'Samira Chen',
    role: 'Product Designer • Toronto',
    product: 'Pulse R2R Desk Hub',
    quote: 'The rotary detent and halo ring make switching headphones feel mechanical.',
  },
];