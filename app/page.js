"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

const WHATSAPP_NUMBER = "2349036639253";
const ADMIN_PASSWORD = "imperial2026";
const STORAGE_KEY = "eih-unit-prices";

const T1 = "rkre3eayb53zkme1k8dp78pr2tn09vyizkmneo4s38";
const T2 = "rkre3f8shz59w8coeqsbrqh7o7idhl29bpa4vy3dx0";
const thumb = (name, ext, hash) =>
  `https://eseimperialhomes.com/wp-content/uploads/elementor/thumbs/${name}-${hash}.${ext}`;
const full = (name, ext) => `https://eseimperialhomes.com/wp-content/uploads/2026/03/${name}.${ext}`;

const IMG = {
  cover: "https://images.pixieset.com/774293011/ef4e49a3196b4b0cc273a4c2e9b375d8-cover.JPG",
  i1572: thumb("IMG_1572", "jpg", T1),
  i1576: thumb("IMG_1576", "jpg", T1),
  i1578full: full("IMG_1578", "jpg"),
  i1579: thumb("IMG_1579", "jpg", T2),
  i1580full: full("IMG_1580", "jpg"),
  i1581: thumb("IMG_1581", "jpg", T1),
  i1583: thumb("IMG_1583", "jpg", T1),
  i1584: thumb("IMG_1584", "jpg", T1),
  i1585: thumb("IMG_1585", "jpg", T2),
  i1586: thumb("IMG_1586", "jpg", T1),
  i1587: thumb("IMG_1587", "jpg", T1),
  i1600: thumb("IMG_1600", "jpg", T2),
  i1601: thumb("IMG_1601", "jpg", T1),
  i1604: thumb("IMG_1604", "png", T1),
  i1605: thumb("IMG_1605", "png", T1),
  i1606: thumb("IMG_1606", "png", T1),
};

const HERO_SLIDES = [
  { src: IMG.cover, caption: "Ese Imperial Homes & Apartments — Lagos" },
  { src: IMG.i1580full, caption: "Bright, modern living spaces" },
  { src: IMG.i1578full, caption: "Entertainment lounge with smart TV" },
  { src: IMG.i1587, caption: "Comfortable, well-lit bedrooms" },
  { src: IMG.i1601, caption: "Thoughtfully finished interiors throughout" },
  { src: IMG.i1584, caption: "Every detail designed for comfort" },
];

const GLOBAL_GALLERY = [IMG.cover, IMG.i1580full, IMG.i1578full, IMG.i1587, IMG.i1601, IMG.i1584, IMG.i1583, IMG.i1605];

const DEFAULT_UNITS = [
  {
    id: "selfcon",
    name: "Self-contained room",
    blurb:
      "Cozy and affordable, perfect for solo guests who just need a comfortable, well-kept base for the night or for longer.",
    price: 15000,
    cover: IMG.i1576,
    gallery: [IMG.i1576, IMG.i1572, IMG.i1583],
  },
  {
    id: "1bed",
    name: "1-bedroom apartment",
    blurb:
      "Fully furnished with its own living room and kitchen — ideal for short stays or guests settling in for a few weeks.",
    price: 25000,
    cover: IMG.i1579,
    gallery: [IMG.i1579, IMG.i1585, IMG.i1600],
  },
  {
    id: "2bed",
    name: "2-bedroom apartment",
    blurb:
      "Comfortable and spacious, with two private bedrooms and a shared living area — great for families, groups or business travellers.",
    price: 38000,
    cover: IMG.i1581,
    gallery: [IMG.i1581, IMG.i1586, IMG.i1604],
  },
  {
    id: "3bed",
    name: "3-bedroom apartment + living room",
    blurb:
      "Our largest family layout — spacious bedrooms, a generous living room, and a snooker board for evenings in.",
    price: 55000,
    cover: IMG.i1587,
    gallery: [IMG.i1587, IMG.i1601, IMG.i1605],
  },
  {
    id: "duplex",
    name: "Luxury duplex",
    blurb:
      "Our most premium stay — a full duplex with a private jacuzzi bath, a complete kitchen, and elevated finishes throughout.",
    price: 95000,
    cover: IMG.i1606,
    gallery: [IMG.i1606, IMG.i1578full, IMG.i1580full],
  },
];

const AMENITIES = [
  { icon: "wifi", label: "Free high-speed Wi-Fi" },
  { icon: "kitchen", label: "Fully equipped kitchen in every unit" },
  { icon: "power", label: "24/7 power — backup generator and solar lighting" },
  { icon: "security", label: "Vigilante security and on-site staff" },
  { icon: "laundry", label: "Washing machine for laundry" },
  { icon: "support", label: "24-hour guest support" },
  { icon: "drinks", label: "Complimentary water and soft drinks" },
  { icon: "airport", label: "Airport pickup on request" },
];

const WHY_US = [
  {
    title: "Premium comfort",
    text: "Beautifully designed apartments that combine elegance with everyday comfort.",
    icon: "home",
  },
  {
    title: "Prime location",
    text: "Easy reach of business districts, markets, restaurants and entertainment spots.",
    icon: "mapPin",
  },
  {
    title: "Security & privacy",
    text: "Modern security systems and on-site staff, so you can fully relax.",
    icon: "security",
  },
  {
    title: "Flexible stays",
    text: "A night, a week, or several months — accommodation options for every plan.",
    icon: "calendar",
  },
  {
    title: "Personalised service",
    text: "A dedicated team that pays attention to the small things that matter.",
    icon: "user",
  },
  {
    title: "Perfect for any occasion",
    text: "A peaceful, well-kept environment whatever brings you to Lagos.",
    icon: "checkCircle",
  },
];

const ICONS = {
  wifi: "M12 20h.01M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 14 0M2 9.5a14.5 14.5 0 0 1 20 0",
  kitchen: "M4 4h16v6H4zM4 14h7v6H4zM13 14h7v6h-7zM8 7v0M8 17v0",
  power: "M13 2 4 14h6l-1 8 9-12h-6l1-8z",
  security: "M12 3 4 6v5c0 5 4 8 8 10 4-2 8-5 8-10V6l-8-3z",
  laundry: "M4 3h16v18H4zM12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM7 6h.01",
  support: "M3 12a9 9 0 1 1 18 0v6a2 2 0 0 1-2 2h-2v-6h4M3 18v-6h4v6H5a2 2 0 0 1-2-2z",
  drinks: "M5 3h14l-2 9a5 5 0 0 1-10 0L5 3zM12 17v4M9 21h6",
  airport: "M2 16l20-7-3 9-5-2-2 4-2-3-8-1z",
  close: "M18 6 6 18M6 6l12 12",
  arrowLeft: "M15 18l-6-6 6-6",
  arrowRight: "M9 18l6-6-6-6",
  star: "M12 2l2.9 6 6.6.9-4.8 4.6 1.1 6.5L12 16.9 6.2 20l1.1-6.5L2.5 8.9 9.1 8 12 2z",
  home: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10",
  mapPin: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  calendar: "M3 4h18v18H3z M16 2v4 M8 2v4 M3 10h18",
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  checkCircle: "M22 11.08V12a10 10 0 1 1-5.93-9.14 M22 4L12 14.01l-3-3",
  phone: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
};

function Icon({ name, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

function HeroVideo() {
  const videoRef = useRef(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const mediaQuery = window.matchMedia("(max-width: 768px), (prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return undefined;

    let timeoutId;
    let idleId;

    const loadVideo = () => setShouldLoadVideo(true);
    const scheduleLoad = () => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(loadVideo, { timeout: 2000 });
      } else {
        timeoutId = window.setTimeout(loadVideo, 1200);
      }
    };

    if (document.readyState === "complete") {
      scheduleLoad();
    } else {
      window.addEventListener("load", scheduleLoad, { once: true });
    }

    return () => {
      window.removeEventListener("load", scheduleLoad);
      if (idleId) window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    if (!videoRef.current || !shouldLoadVideo) return;
    videoRef.current.playbackRate = 0.65;
  }, [shouldLoadVideo]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#1B1411]">
      <img
        src={IMG.cover}
        alt=""
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover scale-110"
      />
      {shouldLoadVideo && (
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={IMG.cover}
          onLoadedData={() => setVideoReady(true)}
          className={`absolute top-1/2 left-1/2 w-full h-full min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-[3.5] transition-opacity duration-700 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
          src="/videos/AllVideo1.mp4"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#1B1411]/85 via-[#1B1411]/40 to-[#1B1411]/10 pointer-events-none" />
    </div>
  );
}

function GalleryModal({ unit, onClose }) {
  const [active, setActive] = useState(0);
  const dialogRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setActive((a) => (a + 1) % unit.gallery.length);
      if (e.key === "ArrowLeft") setActive((a) => (a - 1 + unit.gallery.length) % unit.gallery.length);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [unit, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="bg-[#F7F1E7] rounded-sm border border-[#E0D4C2] w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E0D4C2] shrink-0">
          <div>
            <h3 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }} className="text-xl">
              {unit.name}
            </h3>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8A7B6B] mt-1">
              {unit.gallery.length} photo{unit.gallery.length > 1 ? "s" : ""}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close gallery"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-[#D8CBB8] hover:bg-[#F1E6D6] transition-colors text-[#5C5246]"
          >
            <Icon name="close" className="w-4 h-4" />
          </button>
        </div>

        <div className="relative bg-[#1B1411] shrink-0">
          <img
            src={unit.gallery[active]}
            alt={`${unit.name} photo ${active + 1}`}
            className="w-full max-h-[50vh] object-contain mx-auto"
          />
          {unit.gallery.length > 1 && (
            <>
              <button
                onClick={() => setActive((a) => (a - 1 + unit.gallery.length) % unit.gallery.length)}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-[#F7F1E7]/15 text-[#F7F1E7] hover:bg-[#F7F1E7]/30 transition-colors backdrop-blur-sm"
              >
                <Icon name="arrowLeft" className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActive((a) => (a + 1) % unit.gallery.length)}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-[#F7F1E7]/15 text-[#F7F1E7] hover:bg-[#F7F1E7]/30 transition-colors backdrop-blur-sm"
              >
                <Icon name="arrowRight" className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="p-5 overflow-y-auto grow">
          <p className="text-sm text-[#5C5246] leading-relaxed mb-4">{unit.blurb}</p>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {unit.gallery.map((src, i) => (
              <button
                key={src + i}
                onClick={() => setActive(i)}
                className={`rounded-sm overflow-hidden border-2 transition-colors h-20 sm:h-24 ${
                  i === active ? "border-[#C4582E]" : "border-transparent hover:border-[#D8CBB8]"
                }`}
              >
                <img src={src} alt={`${unit.name} thumbnail ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [units, setUnits] = useState(DEFAULT_UNITS);
  const [selectedUnit, setSelectedUnit] = useState(DEFAULT_UNITS[0].id);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminPass, setAdminPass] = useState("");
  const [saveStatus, setSaveStatus] = useState("");
  const [galleryUnitId, setGalleryUnitId] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const map = JSON.parse(saved);
        setUnits((prev) => prev.map((u) => (map[u.id] != null ? { ...u, price: map[u.id] } : u)));
      }
    } catch (e) {
      // ignore — no saved prices yet
    }
  }, []);

  const fmt = (n) => `\u20a6${Number(n).toLocaleString("en-NG")}`;

  const nights = (() => {
    if (!checkIn || !checkOut) return 0;
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const diff = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  })();

  const unit = units.find((u) => u.id === selectedUnit);
  const total = nights > 0 ? nights * unit.price : 0;
  const galleryUnit = galleryUnitId === 'global' 
    ? { id: 'global', name: "Photo Gallery", blurb: "A glimpse of Ese Imperial Homes.", gallery: GLOBAL_GALLERY }
    : units.find((u) => u.id === galleryUnitId);

  const buildMessage = () => {
    const lines = [
      "Hello Ese Imperial Homes, I'd like to book a stay.",
      `Apartment: ${unit.name}`,
      checkIn ? `Check-in: ${checkIn}` : null,
      checkOut ? `Check-out: ${checkOut}` : null,
      nights > 0 ? `Nights: ${nights}` : null,
      `Guests: ${guests}`,
      total > 0 ? `Estimated total: ${fmt(total)}` : null,
      name ? `Name: ${name}` : null,
      phone ? `Phone: ${phone}` : null,
    ].filter(Boolean);
    return encodeURIComponent(lines.join("\n"));
  };

  const handleBook = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${buildMessage()}`;
    window.open(url, "_blank");
  };

  const updatePrice = (id, value) => {
    setUnits((prev) => prev.map((u) => (u.id === id ? { ...u, price: value } : u)));
  };

  const savePrices = () => {
    try {
      const map = {};
      units.forEach((u) => (map[u.id] = u.price));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
      setSaveStatus("Saved");
      setTimeout(() => setSaveStatus(""), 2000);
    } catch (e) {
      setSaveStatus("Could not save");
      setTimeout(() => setSaveStatus(""), 2000);
    }
  };

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div className="bg-[#F7F1E7] text-[#241F1B]">
      {/* NAV */}
      <header className="sticky top-0 z-30 bg-[#F7F1E7]/95 backdrop-blur border-b border-[#E0D4C2]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="EIH Logo" width={220} height={96} priority className="h-16 md:h-20 w-auto object-contain" />
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm uppercase tracking-[0.15em] text-[#4A4036] font-semibold">
            <a href="#apartments" className="hover:text-[#C4582E] transition-colors">
              Apartments
            </a>
            <a href="#gallery" className="hover:text-[#C4582E] transition-colors">
              Gallery
            </a>
            <a href="#amenities" className="hover:text-[#C4582E] transition-colors">
              Amenities
            </a>
            <a href="#location" className="hover:text-[#C4582E] transition-colors">
              Location
            </a>
            <a href="#booking" className="hover:text-[#C4582E] transition-colors">
              Book
            </a>
          </nav>
          <a
            href="#booking"
            className="px-5 py-2 text-sm uppercase tracking-[0.15em] bg-[#1B3955] text-[#F7F1E7] font-semibold rounded-sm hover:bg-[#15293D] transition-colors"
          >
            Book now
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden min-h-screen">
        <HeroVideo />
        <div className="relative h-full min-h-screen max-w-6xl mx-auto px-6 flex flex-col justify-center text-[#F7F1E7] pt-20 pb-10">
          <div className="absolute top-0 right-6">
            <a 
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="flex w-max items-center gap-2.5 bg-[#C4582E] text-[#F7F1E7] px-5 py-2.5 rounded-b-md shadow-xl hover:bg-[#A8451F] transition-colors"
            >
              <Icon name="phone" className="w-4 h-4" />
              <span className="text-sm font-semibold tracking-wider">Give us a call: +234 903 663 9253</span>
            </a>
          </div>
          <p className="uppercase tracking-[0.3em] text-xs md:text-sm text-[#E3A85B] mb-5 drop-shadow-md">
            Lagos, Nigeria — Igando &amp; Ikotun
          </p>
          <h1
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 700 }}
            className="text-4xl md:text-6xl leading-[1.1] max-w-2xl drop-shadow-xl"
          >
            A quiet, well-kept home in the centre of Lagos
          </h1>
          <p className="mt-6 max-w-xl text-base md:text-lg text-[#EDE4D6]/90 drop-shadow-md">
            Self-contained rooms, family apartments, and a private duplex with a jacuzzi —
            fully furnished, fully serviced, and ready whenever you are.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#apartments"
              className="px-7 py-3 bg-[#C4582E] text-[#F7F1E7] uppercase text-sm tracking-[0.15em] rounded-sm hover:bg-[#A8451F] transition-colors"
            >
              See apartments
            </a>
            <a
              href="#booking"
              className="px-7 py-3 border border-[#F7F1E7]/60 text-[#F7F1E7] uppercase text-sm tracking-[0.15em] rounded-sm hover:bg-[#F7F1E7]/10 transition-colors"
            >
              Check availability
            </a>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="relative z-50 -mt-16 bg-[#F7F1E7] rounded-t-3xl border-b border-[#E0D4C2] shadow-[0_-8px_30px_rgba(0,0,0,0.1)]">
        <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10 text-sm text-[#4A4036]">
          <div>
            <p style={{ fontFamily: "'Fraunces', serif" }} className="text-3xl mb-2 text-[#C4582E]">
              11+1
            </p>
            <p>
              Apartments across our properties, plus one luxury duplex — short stays or several
              months, your choice.
            </p>
          </div>
          <div>
            <p style={{ fontFamily: "'Fraunces', serif" }} className="text-3xl mb-2 text-[#C4582E]">
              24/7
            </p>
            <p>
              Power, security, and guest support — solar backup and a generator keep things
              running through outages.
            </p>
          </div>
          <div>
            <p style={{ fontFamily: "'Fraunces', serif" }} className="text-3xl mb-2 text-[#C4582E]">
              ~35 min
            </p>
            <p>From Murtala Muhammed Airport via Ajao Estate to Ikotun, traffic depending.</p>
          </div>
        </div>
      </section>

      {/* APARTMENTS */}
      <section
        id="apartments"
        className="relative bg-cover bg-center"
        style={{ backgroundImage: "url('/map_bg.png')" }}
      >
        <div className="absolute inset-0 bg-[#F7F1E7]/85 backdrop-blur-[1px]"></div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
          <p className="uppercase tracking-[0.3em] text-xs text-[#C4582E] mb-3">Stay options</p>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }} className="text-3xl md:text-4xl mb-12">
          Find your space
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {units.map((u) => (
            <div
              key={u.id}
              className={`group border rounded-xl overflow-hidden bg-white transition-colors ${
                selectedUnit === u.id ? "border-[#C4582E]" : "border-[#E0D4C2]"
              }`}
            >
              <button
                onClick={() => setGalleryUnitId(u.id)}
                className="relative h-56 w-full overflow-hidden block"
                aria-label={`View photos of ${u.name}`}
              >
                <img
                  src={u.cover}
                  alt={u.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-3 right-3 px-3 py-1.5 bg-[#1B1411]/60 text-[#F7F1E7] text-xs uppercase tracking-[0.2em] rounded-sm backdrop-blur-sm">
                  {u.gallery.length} photos — view gallery
                </span>
              </button>
              <div className="p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }} className="text-xl">
                    {u.name}
                  </h3>
                  <p className="text-[#C4582E] text-lg whitespace-nowrap" style={{ fontFamily: "'Fraunces', serif" }}>
                    {fmt(u.price)}
                    <span className="text-xs text-[#8A7B6B]"> / night</span>
                  </p>
                </div>
                <p className="mt-3 text-sm text-[#5C5246] leading-relaxed">{u.blurb}</p>
              </div>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="bg-[#F1E6D6] border-y border-[#E0D4C2]">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <p className="uppercase tracking-[0.3em] text-xs text-[#C4582E] mb-3">A look inside</p>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }} className="text-3xl md:text-4xl mb-12">
            Photo gallery
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {GLOBAL_GALLERY.map(
              (src, i) => (
                <button
                  key={src + i}
                  onClick={() => setGalleryUnitId('global')}
                  className={`overflow-hidden rounded-xl border border-[#E0D4C2] block w-full hover:opacity-90 transition-opacity ${
                    i === 0 ? "col-span-2 row-span-2 h-64 md:h-full" : "h-32 md:h-48"
                  }`}
                >
                  <img
                    src={src}
                    alt="Ese Imperial Homes interior"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </button>
              )
            )}
          </div>
          <p className="text-sm text-[#8A7B6B] mt-6">
            Tap any image to open the full photo gallery, or tap an apartment above for its specific gallery.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <p className="uppercase tracking-[0.3em] text-xs text-[#C4582E] mb-3">Why choose us</p>
        <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }} className="text-3xl md:text-4xl mb-12">
          Hospitality, done properly
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {WHY_US.map((item) => (
            <div key={item.title} className="border border-[#E0D4C2] rounded-sm p-6 bg-white">
              <Icon name={item.icon} className="w-7 h-7 text-[#C4582E] mb-4" />
              <h3 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }} className="text-lg mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#5C5246] leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AMENITIES */}
      <section id="amenities" className="bg-[#1B3955] text-[#F7F1E7]">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <p className="uppercase tracking-[0.3em] text-xs text-[#E3A85B] mb-3">Everything included</p>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }} className="text-3xl md:text-4xl mb-12">
            Comfort, taken care of
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-8">
            {AMENITIES.map((a) => (
              <div key={a.label} className="flex flex-col gap-3">
                <Icon name={a.icon} className="w-8 h-8 text-[#E3A85B]" />
                <p className="text-sm text-[#EDE4D6]/90 leading-relaxed">{a.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section id="location" className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="uppercase tracking-[0.3em] text-xs text-[#C4582E] mb-3">Where we are</p>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }} className="text-3xl md:text-4xl mb-6">
            Tucked into Alimosho, close to everything
          </h2>
          <p className="text-[#5C5246] leading-relaxed mb-4">
            Our Igando property sits on Otunba Bamidele Street, near Alhaji Ede Bus Stop — and our
            Ikotun property is reached through Ajao Estate, about 35 minutes from the airport
            depending on traffic.
          </p>
          <p className="text-[#5C5246] leading-relaxed mb-4">
            The full address is shared once your booking is confirmed, for the privacy and
            security of all our guests.
          </p>
          <ul className="text-sm text-[#5C5246] space-y-2 mt-6">
            <li>— 15, Otunba Bamidele Street, Alhaji Ede B/Stop, Igando, Alimosho, Lagos</li>
            <li>— Ikotun, Lagos (reached via Ajao Estate)</li>
          </ul>
        </div>
        <div className="h-80 rounded-sm overflow-hidden border border-[#E0D4C2]">
          <img
            src={IMG.i1605}
            alt="Ese Imperial Homes exterior"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* BOOKING */}
      <section
        id="booking"
        className="relative bg-cover bg-center border-t border-[#E0D4C2]"
        style={{ backgroundImage: "url('/map_bg.png')" }}
      >
        <div className="absolute inset-0 bg-[#F1E6D6]/85 backdrop-blur-[1px]"></div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 py-20">
          <p className="uppercase tracking-[0.3em] text-xs text-[#C4582E] mb-3">Book your stay</p>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }} className="text-3xl md:text-4xl mb-8">
            Tell us when you&apos;re coming
          </h2>

          <div className="bg-white border border-[#E0D4C2] rounded-sm p-6 md:p-8 space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-[0.15em] text-[#6B5D4F] mb-2">Apartment</label>
              <select
                value={selectedUnit}
                onChange={(e) => setSelectedUnit(e.target.value)}
                className="w-full border border-[#D8CBB8] rounded-sm px-3 py-2.5 bg-white text-[#241F1B] focus:outline-none focus:ring-2 focus:ring-[#C4582E]/40"
              >
                {units.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} — {fmt(u.price)}/night
                  </option>
                ))}
              </select>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-[#6B5D4F] mb-2">Check-in</label>
                <input
                  type="date"
                  min={todayStr}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full border border-[#D8CBB8] rounded-sm px-3 py-2.5 bg-white text-[#241F1B] focus:outline-none focus:ring-2 focus:ring-[#C4582E]/40"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-[#6B5D4F] mb-2">Check-out</label>
                <input
                  type="date"
                  min={checkIn || todayStr}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full border border-[#D8CBB8] rounded-sm px-3 py-2.5 bg-white text-[#241F1B] focus:outline-none focus:ring-2 focus:ring-[#C4582E]/40"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-[#6B5D4F] mb-2">Guests</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={guests}
                  onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))}
                  className="w-full border border-[#D8CBB8] rounded-sm px-3 py-2.5 bg-white text-[#241F1B] focus:outline-none focus:ring-2 focus:ring-[#C4582E]/40"
                />
              </div>
              <div className="flex flex-col justify-end">
                <p className="text-xs uppercase tracking-[0.15em] text-[#6B5D4F] mb-2">Estimated total</p>
                <p style={{ fontFamily: "'Fraunces', serif" }} className="text-2xl text-[#C4582E]">
                  {nights > 0
                    ? `${fmt(total)} for ${nights} night${nights > 1 ? "s" : ""}`
                    : fmt(unit.price) + " / night"}
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-[#6B5D4F] mb-2">Your name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full border border-[#D8CBB8] rounded-sm px-3 py-2.5 bg-white text-[#241F1B] focus:outline-none focus:ring-2 focus:ring-[#C4582E]/40"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-[#6B5D4F] mb-2">Phone number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 0803 000 0000"
                  className="w-full border border-[#D8CBB8] rounded-sm px-3 py-2.5 bg-white text-[#241F1B] focus:outline-none focus:ring-2 focus:ring-[#C4582E]/40"
                />
              </div>
            </div>

            <button
              onClick={handleBook}
              className="w-full py-3.5 bg-[#1B3955] text-[#F7F1E7] uppercase text-sm tracking-[0.2em] rounded-sm hover:bg-[#15293D] transition-colors flex items-center justify-center gap-2"
            >
              Send booking request on WhatsApp
            </button>
            <p className="text-xs text-[#8A7B6B] text-center">
              This opens WhatsApp with your details filled in. Our team will confirm availability
              and share the full address.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#241F1B] text-[#EDE4D6]">
        <div className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">
          <div>
            <div className="mb-4">
              <Image src="/logo.png" alt="EIH Logo" width={240} height={112} className="h-20 md:h-24 w-auto object-contain" />
            </div>
            <p className="text-sm text-[#B8A998] leading-relaxed">
              Ese Imperial Homes &amp; Apartments — luxury living, exceptional comfort, memorable
              stays, right in Lagos.
            </p>
          </div>
          <div className="text-sm text-[#B8A998] space-y-2">
            <p className="uppercase tracking-[0.2em] text-xs text-[#E3A85B] mb-2">Contact</p>
            <p>WhatsApp / calls: +234 903 663 9253</p>
            <p>+234 802 623 6187</p>
            <p>eseimperialhome@gmail.com</p>
          </div>
          <div className="text-sm text-[#B8A998] space-y-2">
            <p className="uppercase tracking-[0.2em] text-xs text-[#E3A85B] mb-2">Properties</p>
            <p>Igando, Alimosho — 15 Otunba Bamidele Street</p>
            <p>Ikotun, Lagos — via Ajao Estate</p>
          </div>
        </div>
        <div className="border-t border-[#3A332C] py-6 px-6 max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#8A7B6B]">
          <p>Live in comfort. Stay in style. Only at Imperial Home.</p>
          <button onClick={() => setAdminOpen((v) => !v)} className="underline hover:text-[#E3A85B] transition-colors">
            Manage prices
          </button>
        </div>
      </footer>

      {/* GALLERY MODAL */}
      {galleryUnit && <GalleryModal unit={galleryUnit} onClose={() => setGalleryUnitId(null)} />}

      {/* ADMIN PANEL */}
      {adminOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-[#F7F1E7] rounded-sm border border-[#E0D4C2] max-w-lg w-full p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 style={{ fontFamily: "'Fraunces', serif", fontWeight: 500 }} className="text-xl">
                Price manager
              </h3>
              <button onClick={() => setAdminOpen(false)} className="text-[#8A7B6B] hover:text-[#241F1B]">
                Close
              </button>
            </div>

            {!adminUnlocked ? (
              <div className="space-y-3">
                <p className="text-sm text-[#5C5246]">Enter the staff password to edit nightly rates.</p>
                <input
                  type="password"
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  placeholder="Password"
                  className="w-full border border-[#D8CBB8] rounded-sm px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-[#C4582E]/40"
                />
                <button
                  onClick={() => adminPass === ADMIN_PASSWORD && setAdminUnlocked(true)}
                  className="w-full py-2.5 bg-[#1B3955] text-[#F7F1E7] uppercase text-sm tracking-[0.15em] rounded-sm hover:bg-[#15293D] transition-colors"
                >
                  Unlock
                </button>
                <p className="text-xs text-[#8A7B6B]">
                  Default password: imperial2026 — change ADMIN_PASSWORD in app/page.js.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {units.map((u) => (
                  <div key={u.id} className="flex items-center justify-between gap-4">
                    <p className="text-sm">{u.name}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-[#8A7B6B]">{"\u20a6"}</span>
                      <input
                        type="number"
                        value={u.price}
                        onChange={(e) => updatePrice(u.id, Number(e.target.value))}
                        className="w-28 border border-[#D8CBB8] rounded-sm px-2 py-1.5 bg-white text-right focus:outline-none focus:ring-2 focus:ring-[#C4582E]/40"
                      />
                    </div>
                  </div>
                ))}
                <button
                  onClick={savePrices}
                  className="w-full py-2.5 bg-[#C4582E] text-[#F7F1E7] uppercase text-sm tracking-[0.15em] rounded-sm hover:bg-[#A8451F] transition-colors"
                >
                  {saveStatus || "Save prices"}
                </button>
                <p className="text-xs text-[#8A7B6B]">
                  Prices are saved on this device/browser and update the booking total here.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
