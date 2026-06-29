import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bell, ChevronDown, LogOut, User, ListVideo } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { useProfileStore } from "@/store/profileStore";
import { useAuth } from "@/hooks/useAuth";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuthStore();
  const { activeProfile } = useProfileStore();
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`fixed top-0 inset-x-0 z-40 flex items-center justify-between px-4 md:px-16 py-4 transition-all duration-500 ${scrolled ? "bg-[#141414]" : "bg-gradient-to-b from-black/80 to-transparent"}`}>
      <div className="flex items-center gap-8">
        <Link to="/browse">
          <span className="text-red-600 text-2xl md:text-3xl font-black tracking-tighter select-none">NETFLIX</span>
        </Link>
        <div className="hidden md:flex items-center gap-5 text-sm">
          {[["Home", "/browse"], ["TV Shows", "/browse?type=series"], ["Movies", "/browse?type=movie"], ["My List", "/watchlist"]].map(([label, path]) => (
            <Link key={path} to={path} className={`transition-colors ${location.pathname === path ? "text-white font-semibold" : "text-zinc-300 hover:text-white"}`}>
              {label}
            </Link>
          ))}
        </div>
      </div>

      {user && (
        <div className="flex items-center gap-4">
          <button onClick={() => navigate("/search")} className="text-zinc-300 hover:text-white transition-colors">
            <Search size={19} />
          </button>
          <button className="text-zinc-300 hover:text-white transition-colors relative">
            <Bell size={19} />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-600 rounded-full" />
          </button>
          <div className="relative">
            <button className="flex items-center gap-1.5" onClick={() => setMenuOpen(!menuOpen)}>
              <img src={activeProfile?.avatar} className="w-8 h-8 rounded object-cover bg-zinc-800" />
              <motion.div animate={{ rotate: menuOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown size={15} className="text-zinc-300" />
              </motion.div>
            </button>
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  className="absolute right-0 top-11 w-52 bg-[#141414]/95 backdrop-blur border border-zinc-800 rounded-lg shadow-2xl overflow-hidden"
                  initial={{ opacity: 0, y: -8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                >
                  <div className="p-3 border-b border-zinc-800">
                    <p className="text-sm font-semibold text-white">{activeProfile?.name}</p>
                    <p className="text-xs text-zinc-400 truncate">{user.email}</p>
                  </div>
                  <div className="p-1">
                    {[
                      { icon: User, label: "Manage Profiles", to: "/manage-profiles" },
                      { icon: ListVideo, label: "My List", to: "/watchlist" },
                    ].map(({ icon: Icon, label, to }) => (
                      <Link key={to} to={to} onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white rounded transition-colors">
                        <Icon size={15} /> {label}
                      </Link>
                    ))}
                    <button onClick={() => { setMenuOpen(false); signOut(); }}
                      className="w-full flex items-center gap-3 px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white rounded transition-colors">
                      <LogOut size={15} /> Sign Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </nav>
  );
};