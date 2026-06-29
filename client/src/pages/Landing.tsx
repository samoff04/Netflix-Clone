import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Plus } from "lucide-react";

const POSTERS = [
  "https://m.media-amazon.com/images/M/MV5BMDFkYTc0MGEtZmNhMC00ZDIzLWFmNTEtODM1ZmRlYWMwMWFmXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg",
  "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg",
  "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg",
  "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVlLTM5YTctYTE1OWQyZTZhNjE2XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
  "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg",
  "https://m.media-amazon.com/images/M/MV5BNzA5ZDJhZWMtODU5NS00NDkyLWI1MTItZTZhZjk1YzNjNWQ4XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
  "https://m.media-amazon.com/images/M/MV5BYTViNjMyNmUtNDFkNC00ZDRiLThjMjItZjc3YzJhYWMyNzUyXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
  "https://m.media-amazon.com/images/M/MV5BNWNiNWQ4YWQtNjBkOS00NDQ0LTk2NTctNTNhNjVjMzVhYzI0XkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_SX300.jpg",
  "https://m.media-amazon.com/images/M/MV5BMjExMjkwNTQ0Nl5BMl5BanBnXkFtZTcwNTY0OTk1Mw@@._V1_SX300.jpg",
  "https://m.media-amazon.com/images/M/MV5BZjZhNzI1ZTItNGNhMS00YTM4LTk2N2ItYmQzNzZmZmVhMzVjXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
  "https://m.media-amazon.com/images/M/MV5BMTU2NjA1ODgzMF5BMl5BanBnXkFtZTgwMTM2MTI4MjE@._V1_SX300.jpg",
  "https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_SX300.jpg",
];

const faqs = [
  { q: "What is Netflix?", a: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices." },
  { q: "How much does Netflix cost?", a: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans start from $6.99 a month. No extra costs, no contracts." },
  { q: "Where can I watch?", a: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web from your personal computer or on any internet-connected device." },
  { q: "How do I cancel?", a: "Netflix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks." },
  { q: "What can I watch on Netflix?", a: "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more." },
  { q: "Is Netflix good for kids?", a: "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space." },
];

export const Landing = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="bg-black text-white min-h-screen">

      {/* Hero */}
      <div className="relative min-h-screen flex flex-col overflow-hidden">

        {/* Poster grid background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="grid grid-cols-4 md:grid-cols-6 gap-1 opacity-40 scale-110 rotate-[-8deg] origin-center"
            style={{ transform: "rotate(-8deg) scale(1.15)", marginTop: "-5%" }}>
            {[...POSTERS, ...POSTERS].map((src, i) => (
              <div key={i} className="aspect-[2/3] overflow-hidden rounded">
                <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
              </div>
            ))}
          </div>
          {/* Vignette overlays */}
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.75) 100%)" }} />
          <div className="absolute bottom-0 left-0 right-0 h-48" style={{ background: "linear-gradient(to top, black, transparent)" }} />
          <div className="absolute top-0 left-0 right-0 h-32" style={{ background: "linear-gradient(to bottom, black, transparent)" }} />
          {/* Pink glow line like real Netflix */}
          <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(to right, transparent, #e50914, transparent)", boxShadow: "0 0 40px 8px rgba(229,9,20,0.5)" }} />
        </div>

        {/* Nav */}
        <div className="relative z-10 flex items-center justify-between px-6 md:px-16 py-5">
          <span className="text-red-600 text-3xl md:text-4xl font-black tracking-tighter select-none">NETFLIX</span>
          <div className="flex items-center gap-3">
            <select className="bg-transparent border border-zinc-400 text-white text-sm px-3 py-1 rounded cursor-pointer">
              <option>English</option>
              <option>Hindi</option>
            </select>
            <button onClick={() => navigate("/login")} className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-1.5 rounded text-sm transition-colors">
              Sign In
            </button>
          </div>
        </div>

        {/* Hero content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 pb-20">
          <motion.h1 className="text-4xl md:text-6xl font-black mb-4 max-w-2xl leading-tight"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            Unlimited movies, shows, and more
          </motion.h1>
          <motion.p className="text-lg md:text-2xl font-medium mb-2"
            initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
            Starts at $6.99. Cancel at any time.
          </motion.p>
          <motion.p className="text-sm md:text-base text-zinc-200 mb-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            Ready to watch? Enter your email to create or restart your membership.
          </motion.p>
          <motion.div className="flex flex-col sm:flex-row gap-2 w-full max-w-xl"
            initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <input
              type="email" placeholder="Email address" value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3.5 bg-black/60 border border-zinc-500 rounded text-white placeholder-zinc-400 focus:outline-none focus:border-white text-base backdrop-blur-sm"
            />
            <button onClick={() => navigate(`/signup${email ? `?email=${encodeURIComponent(email)}` : ""}`)}
              className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-7 py-3.5 rounded text-lg transition-colors whitespace-nowrap">
              Get Started <ChevronRight size={22} />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Trending Now */}
      <div className="px-4 md:px-16 py-10 bg-black">
        <h2 className="text-white text-xl font-bold mb-5">Trending Now</h2>
        <div className="flex gap-2 overflow-x-auto pb-4" style={{ scrollbarWidth: "none" }}>
          {POSTERS.slice(0, 10).map((src, i) => (
            <div key={i} className="relative flex-shrink-0 cursor-pointer group"
              style={{ width: "clamp(120px,13vw,180px)" }}
              onClick={() => navigate("/signup")}>
              <div className="absolute -left-3 bottom-0 text-[70px] font-black leading-none select-none z-10"
                style={{ color: "transparent", WebkitTextStroke: "2px #555", fontFamily: "Arial Black, sans-serif" }}>
                {i + 1}
              </div>
              <div className="relative z-20 ml-5 rounded-md overflow-hidden" style={{ aspectRatio: "2/3" }}>
                <img src={src} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/150x220/141414/333?text=N/A"; }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* More reasons to join */}
      <div className="px-4 md:px-16 py-10 bg-black border-t border-zinc-900">
        <h2 className="text-white text-xl font-bold mb-5">More reasons to join</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { title: "Enjoy on your TV", desc: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.", emoji: "📺" },
            { title: "Download your shows to watch offline", desc: "Save your favourites easily and always have something to watch.", emoji: "⬇️" },
            { title: "Watch everywhere", desc: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.", emoji: "📱" },
            { title: "Create profiles for kids", desc: "Send kids on adventures with their favourite characters in a space made just for them — free with your membership.", emoji: "👶" },
          ].map((item) => (
            <div key={item.title} className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] rounded-2xl p-5 flex flex-col justify-between min-h-48 border border-zinc-800/50">
              <div>
                <h3 className="text-white font-bold text-base mb-2">{item.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
              <div className="text-right text-4xl mt-4">{item.emoji}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="px-4 md:px-16 py-12 bg-black border-t border-zinc-900">
        <h2 className="text-white text-xl font-bold mb-5">Frequently Asked Questions</h2>
        <div className="flex flex-col gap-2 mb-10">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                className="w-full flex items-center justify-between px-5 py-4 bg-zinc-800 hover:bg-zinc-700 text-left text-base font-medium text-white transition-colors"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                {faq.q}
                <motion.span animate={{ rotate: openFaq === i ? 45 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0 ml-4">
                  <Plus size={24} />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
                    transition={{ duration: 0.25 }} className="overflow-hidden">
                    <div className="px-5 py-4 bg-zinc-800 border-t border-zinc-600 text-zinc-200 text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        <p className="text-center text-sm md:text-base text-white mb-4">
          Ready to watch? Enter your email to create or restart your membership.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 max-w-xl mx-auto">
          <input type="email" placeholder="Email address"
            className="flex-1 px-4 py-3.5 bg-black border border-zinc-600 rounded text-white placeholder-zinc-500 focus:outline-none focus:border-white text-base" />
          <button onClick={() => navigate("/signup")}
            className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-7 py-3.5 rounded text-lg transition-colors whitespace-nowrap">
            Get Started <ChevronRight size={22} />
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 md:px-16 py-10 bg-black border-t border-zinc-900 text-zinc-500 text-sm">
        <p className="mb-5">Questions? Call <span className="underline cursor-pointer">000-800-919-1743</span></p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-4 mb-6 text-xs">
          {["FAQ", "Help Centre", "Account", "Media Centre", "Investor Relations", "Jobs", "Cookie Preferences", "Privacy",
            "Terms of Use", "Contact Us", "Speed Test", "Legal Notices", "Only on Netflix", "Ways to Watch", "Corporate Information", "Ad Choices"].map((l) => (
            <span key={l} className="hover:underline hover:text-zinc-300 cursor-pointer transition-colors">{l}</span>
          ))}
        </div>
        <select className="bg-transparent border border-zinc-600 text-zinc-400 text-sm px-3 py-1.5 rounded cursor-pointer mb-4">
          <option>English</option><option>Hindi</option>
        </select>
        <p className="text-xs mt-2">Netflix India</p>
      </div>
    </div>
  );
};