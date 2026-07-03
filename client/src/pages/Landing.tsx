import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Plus } from "lucide-react";

const POSTERS = [
  "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&q=80",
  "https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?w=300&q=80",
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=300&q=80",
  "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=300&q=80",
  "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=300&q=80",
  "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=300&q=80",
  "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=300&q=80",
  "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&q=80",
  "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=300&q=80",
  "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=300&q=80",
  "https://images.unsplash.com/photo-1512070679279-8988d32161be?w=300&q=80",
  "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=300&q=80",
  "https://images.unsplash.com/photo-1547153760-18fc86324498?w=300&q=80",
  "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=300&q=80",
  "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&q=80",
  "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=300&q=80",
  "https://images.unsplash.com/photo-1642239817988-d0f67f28bfb1?w=300&q=80",
  "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=300&q=80",
];

const faqs = [
  { q: "What is Netflix?", a: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices." },
  { q: "How much does Netflix cost?", a: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans start from $6.99 a month. No extra costs, no contracts." },
  { q: "Where can I watch?", a: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web from your personal computer or on any internet-connected device." },
  { q: "How do I cancel?", a: "Netflix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks." },
  { q: "What can I watch on Netflix?", a: "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more." },
  { q: "Is Netflix good for kids?", a: "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space." },
];

const ALL_POSTERS = [...POSTERS, ...POSTERS, ...POSTERS];

export const Landing = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const COLS = 8;
  const PER_COL = Math.ceil(ALL_POSTERS.length / COLS);
  const columns = Array.from({ length: COLS }, (_, i) =>
    ALL_POSTERS.slice(i * PER_COL, (i + 1) * PER_COL)
  );

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">

      {/* ── HERO ── */}
      <div className="relative min-h-screen flex flex-col overflow-hidden">

        {/* Poster collage — tilted like real Netflix */}
        <div
          className="absolute inset-0 flex gap-2 items-start justify-center"
          style={{
            transform: "rotate(-20deg) scale(1.6) translateY(-8%)",
            transformOrigin: "center center",
          }}
        >
          {columns.map((col, ci) => (
            <motion.div
              key={ci}
              className="flex flex-col gap-2 flex-shrink-0"
              style={{ width: "12vw" }}
              animate={{ y: ci % 2 === 0 ? [0, -30, 0] : [0, 30, 0] }}
              transition={{ duration: 12 + ci * 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              {col.map((src, ri) => (
                <div key={ri} className="rounded-md overflow-hidden" style={{ aspectRatio: "2/3" }}>
                  <img
                    src={src}
                    alt=""
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => { (e.target as HTMLImageElement).style.opacity = "0"; }}
                  />
                </div>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Dark overlay — heavy center vignette */}
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0.97) 100%)"
        }} />

        {/* Red glow at bottom — exactly like Netflix */}
        <div className="absolute bottom-0 left-0 right-0" style={{ height: "6px", background: "linear-gradient(to right, #e50914, #b20710, #e50914)", boxShadow: "0 0 60px 20px rgba(229,9,20,0.5)" }} />
        <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: "linear-gradient(to top, rgba(229,9,20,0.08), transparent)" }} />

        {/* Navbar */}
        <div className="relative z-10 flex items-center justify-between px-6 md:px-14 py-5">
          <span className="text-red-600 text-3xl md:text-4xl font-black tracking-tighter select-none" style={{ fontFamily: "Arial Black, sans-serif" }}>
            NETFLIX
          </span>
          <div className="flex items-center gap-3">
            <div className="relative">
              <select className="appearance-none bg-transparent border border-zinc-400 text-white text-xs px-3 py-1.5 pr-7 rounded cursor-pointer focus:outline-none">
                <option className="bg-black">English</option>
                <option className="bg-black">Hindi</option>
              </select>
              <svg className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-white pointer-events-none" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
              </svg>
            </div>
            <button
              onClick={() => navigate("/login")}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-1.5 rounded text-sm transition-colors"
            >
              Sign In
            </button>
          </div>
        </div>

        {/* Hero Text */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 pb-20">
          <motion.h1
            className="text-5xl md:text-7xl font-black mb-5 leading-tight max-w-3xl"
            style={{ fontFamily: "Arial Black, sans-serif" }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Unlimited movies, shows, and more
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl font-semibold mb-2"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            Starts at $6.99. Cancel at any time.
          </motion.p>
          <motion.p
            className="text-sm md:text-base text-zinc-200 mb-7"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Ready to watch? Enter your email to create or restart your membership.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row w-full max-w-2xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-5 py-4 bg-black/60 border border-zinc-500 text-white placeholder-zinc-400 focus:outline-none focus:border-white text-base backdrop-blur-sm"
              style={{ borderRadius: "2px 0 0 2px" }}
            />
            <button
              onClick={() => navigate(`/signup${email ? `?email=${encodeURIComponent(email)}` : ""}`)}
              className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold px-8 py-4 text-xl transition-colors whitespace-nowrap"
              style={{ borderRadius: "0 2px 2px 0" }}
            >
              Get Started <ChevronRight size={26} />
            </button>
          </motion.div>
        </div>
      </div>

      {/* ── TRENDING ── */}
      <div className="bg-black border-t-8 border-zinc-900 px-4 md:px-16 py-10">
        <h2 className="text-white text-xl font-bold mb-5">Trending Now</h2>
        <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {POSTERS.slice(0, 10).map((src, i) => (
            <motion.div
              key={i}
              className="relative flex-shrink-0 cursor-pointer group"
              style={{ width: "clamp(110px, 11vw, 160px)" }}
              whileHover={{ scale: 1.06, zIndex: 10 }}
              transition={{ duration: 0.18 }}
              onClick={() => navigate("/signup")}
            >
              <div
                className="absolute bottom-0 left-0 font-black select-none leading-none z-10 text-zinc-800"
                style={{ fontSize: "clamp(60px, 8vw, 100px)", WebkitTextStroke: "2px #444", lineHeight: 1 }}
              >
                {i + 1}
              </div>
              <div className="relative z-20 ml-6 rounded-md overflow-hidden" style={{ aspectRatio: "2/3" }}>
                <img src={src} alt="" className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-200"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── MORE REASONS ── */}
      <div className="bg-black border-t-8 border-zinc-900 px-4 md:px-16 py-12">
        <h2 className="text-white text-xl font-bold mb-6">More reasons to join</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Enjoy on your TV", desc: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.", bg: "from-[#1a0a3d] to-[#0d0620]", icon: "📺" },
            { title: "Download your shows to watch offline", desc: "Save your favourites easily and always have something to watch.", bg: "from-[#0a1a3d] to-[#060d20]", icon: "⬇️" },
            { title: "Watch everywhere", desc: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.", bg: "from-[#0a1a3d] to-[#060d20]", icon: "📱" },
            { title: "Create profiles for kids", desc: "Send kids on adventures with their favourite characters in a space made just for them.", bg: "from-[#1a0a3d] to-[#0d0620]", icon: "🧒" },
          ].map((item) => (
            <motion.div
              key={item.title}
              className={`bg-gradient-to-br ${item.bg} rounded-2xl p-5 flex flex-col justify-between min-h-52 border border-indigo-900/30`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div>
                <h3 className="text-white font-bold text-base mb-2 leading-snug">{item.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
              <div className="text-right text-5xl mt-4">{item.icon}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── FAQ ── */}
      <div className="bg-black border-t-8 border-zinc-900 px-4 md:px-16 py-14">
        <h2 className="text-white text-3xl md:text-4xl font-black mb-6">Frequently Asked Questions</h2>
        <div className="flex flex-col gap-2 mb-12 max-w-4xl">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                className="w-full flex items-center justify-between px-6 py-5 bg-[#2d2d2d] hover:bg-[#414141] text-left text-lg md:text-xl font-medium text-white transition-colors"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span>{faq.q}</span>
                <motion.span
                  animate={{ rotate: openFaq === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0 ml-6 text-3xl font-thin"
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {openFaq === i && (
                  <motion.div
                    key="body"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 py-5 bg-[#2d2d2d] border-t border-zinc-600 text-lg text-zinc-200 leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <p className="text-center text-sm md:text-base text-white mb-5">
          Ready to watch? Enter your email to create or restart your membership.
        </p>
        <div className="flex flex-col sm:flex-row max-w-2xl mx-auto">
          <input
            type="email"
            placeholder="Email address"
            className="flex-1 px-5 py-4 bg-black/80 border border-zinc-500 text-white placeholder-zinc-500 focus:outline-none focus:border-white text-base"
            style={{ borderRadius: "2px 0 0 2px" }}
          />
          <button
            onClick={() => navigate("/signup")}
            className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 text-xl transition-colors whitespace-nowrap"
            style={{ borderRadius: "0 2px 2px 0" }}
          >
            Get Started <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <div className="bg-black border-t-8 border-zinc-900 px-6 md:px-16 py-12 text-zinc-500">
        <p className="text-sm mb-6">
          Questions? Call <span className="underline cursor-pointer">000-800-919-1743</span>
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-4 mb-8 text-xs">
          {["FAQ", "Help Centre", "Account", "Media Centre", "Investor Relations", "Jobs", "Cookie Preferences",
            "Privacy", "Terms of Use", "Contact Us", "Speed Test", "Legal Notices",
            "Only on Netflix", "Ways to Watch", "Corporate Information", "Ad Choices",
          ].map((l) => (
            <span key={l} className="hover:underline hover:text-zinc-300 cursor-pointer transition-colors">{l}</span>
          ))}
        </div>
        <div className="relative inline-block mb-6">
          <select className="appearance-none bg-transparent border border-zinc-600 text-zinc-400 text-sm px-3 py-1.5 pr-7 rounded cursor-pointer focus:outline-none">
            <option className="bg-black">English</option>
            <option className="bg-black">Hindi</option>
          </select>
          <svg className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-zinc-400 pointer-events-none" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
          </svg>
        </div>
        <p className="text-xs">Netflix India</p>
        <p className="text-xs mt-1 text-zinc-700">This page is protected by Google reCAPTCHA to ensure you're not a bot.</p>
      </div>
    </div>
  );
};