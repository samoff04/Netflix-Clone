import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bell, ChevronDown, LogOut, User, ListVideo, X } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import { useProfileStore } from "@/store/profileStore";
import { useAuth } from "@/hooks/useAuth";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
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

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchVal.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchVal.trim())}`);
      setSearchOpen(false);
      setSearchVal("");
    }
    if (e.key === "Escape") {
      setSearchOpen(false);
      setSearchVal("");
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-40 flex items-center justify-between px-4 md:px-14 py-4 transition-all duration-500 ${
        scrolled ? "bg-[#141414]" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="flex items-center gap-6">
        <Link to="/browse" className="flex-shrink-0">
          <span className="text-red-600 text-2xl md:text-3xl font-black tracking-tighter select-none">
            NETFLIX
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-5 text-sm">
          {[
            { label: "Home", path: "/browse" },
            { label: "TV Shows", path: "/browse?type=series" },
            { label: "Movies", path: "/browse?type=movie" },
            { label: "My List", path: "/watchlist" },
          ].map(({ label, path }) => (
            <Link
              key={path}
              to={path}
              className={`transition-colors hover:text-zinc-300 ${
                isActive(path.split("?")[0])
                  ? "text-white font-semibold"
                  : "text-zinc-400"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      {user && (
        <div className="flex items-center gap-4">
          {/* Search — expands like real Netflix */}
          <div className="flex items-center">
            <AnimatePresence>
              {searchOpen && (
                <motion.div
                  className="flex items-center border border-white bg-black/80 backdrop-blur-sm"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "220px", opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <Search size={16} className="text-white ml-3 flex-shrink-0" />
                  <input
                    ref={searchRef}
                    type="text"
                    value={searchVal}
                    onChange={(e) => setSearchVal(e.target.value)}
                    onKeyDown={handleSearch}
                    placeholder="Titles, people, genres"
                    className="bg-transparent text-white placeholder-zinc-400 text-sm px-3 py-1.5 w-full focus:outline-none"
                  />
                  {searchVal && (
                    <button onClick={() => setSearchVal("")} className="mr-2 text-zinc-400 hover:text-white">
                      <X size={14} />
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-white hover:text-zinc-300 transition-colors p-1"
            >
              <Search size={20} />
            </button>
          </div>

          <button className="text-white hover:text-zinc-300 transition-colors relative">
            <Bell size={20} />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-600 rounded-full" />
          </button>

          {/* Profile menu */}
          <div className="relative">
            <button
              className="flex items-center gap-1.5"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <img
                src={activeProfile?.avatar}
                alt={activeProfile?.name}
                className="w-8 h-8 rounded object-cover bg-zinc-800"
              />
              <motion.div
                animate={{ rotate: menuOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown size={14} className="text-zinc-300" />
              </motion.div>
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  className="absolute right-0 top-12 w-52 bg-black/95 backdrop-blur border border-zinc-800 shadow-2xl"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                >
                  <div className="p-3 border-b border-zinc-800">
                    <div className="flex items-center gap-3">
                      <img
                        src={activeProfile?.avatar}
                        className="w-8 h-8 rounded object-cover bg-zinc-800"
                      />
                      <div>
                        <p className="text-sm font-semibold text-white">{activeProfile?.name}</p>
                        <p className="text-xs text-zinc-400 truncate">{user.email}</p>
                      </div>
                    </div>
                  </div>
                  <div className="py-1">
                    {[
                      { icon: User, label: "Manage Profiles", to: "/manage-profiles" },
                      { icon: ListVideo, label: "My List", to: "/watchlist" },
                    ].map(({ icon: Icon, label, to }) => (
                      <Link
                        key={to}
                        to={to}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-zinc-300 hover:text-white hover:bg-zinc-800/60 transition-colors"
                      >
                        <Icon size={15} /> {label}
                      </Link>
                    ))}
                    <div className="border-t border-zinc-800 mt-1 pt-1">
                      <button
                        onClick={() => { setMenuOpen(false); signOut(); }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-zinc-300 hover:text-white hover:bg-zinc-800/60 transition-colors"
                      >
                        <LogOut size={15} /> Sign out of Netflix
                      </button>
                    </div>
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