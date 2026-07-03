import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Spinner } from "@/components/ui/Spinner";
import toast from "react-hot-toast";

export const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { toast.error("Please enter your name"); return; }
    if (!email) { toast.error("Please enter your email"); return; }
    if (password.length < 6) { toast.error("Password must be at least 6 characters"); return; }
    setLoading(true);
    try { await signUp(email, password, name); }
    catch (err: unknown) { toast.error(err instanceof Error ? err.message : "Signup failed"); }
    finally { setLoading(false); }
  };

  return (
    <div className="relative min-h-screen bg-black overflow-hidden flex flex-col">

      {/* Background — same cinema room as Login */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=60"
          alt=""
          className="w-full h-full object-cover opacity-30"
          style={{ filter: "blur(2px)" }}
        />
        <div className="absolute inset-0" style={{
          background: "linear-gradient(to top, rgba(80,0,0,0.6) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.5) 100%)"
        }} />
        <div className="absolute bottom-0 left-0 right-0 h-64" style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(180,0,0,0.35) 0%, transparent 100%)"
        }} />
      </div>

      {/* Blurred NETFLIX text behind form */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span
          className="text-red-700 font-black tracking-tighter opacity-20"
          style={{ fontSize: "clamp(80px, 18vw, 220px)", fontFamily: "Arial Black, sans-serif", filter: "blur(4px)" }}
        >
          NETFLIX
        </span>
      </div>

      {/* Nav */}
      <div className="relative z-10 px-6 md:px-14 py-5">
        <Link to="/">
          <span className="text-red-600 text-3xl font-black tracking-tighter select-none" style={{ fontFamily: "Arial Black, sans-serif" }}>
            NETFLIX
          </span>
        </Link>
      </div>

      {/* Form */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4">
        <motion.div
          className="w-full max-w-sm"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <h1 className="text-white text-3xl md:text-4xl font-black mb-1" style={{ fontFamily: "Arial Black, sans-serif" }}>
            Create Account
          </h1>
          <p className="text-zinc-400 text-sm mb-6">Join Netflix today. Cancel anytime.</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              className="w-full px-4 py-4 rounded text-white placeholder-zinc-400 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-400"
              style={{ background: "rgba(50,50,50,0.85)" }}
            />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              className="w-full px-4 py-4 rounded text-white placeholder-zinc-400 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-400"
              style={{ background: "rgba(50,50,50,0.85)" }}
            />
            <div className="relative">
              <input
                type={show ? "text" : "password"}
                placeholder="Add a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                className="w-full px-4 py-4 rounded text-white placeholder-zinc-400 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-400 pr-12"
                style={{ background: "rgba(50,50,50,0.85)" }}
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition-colors"
              >
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-70 text-white font-bold py-4 rounded text-base transition-colors mt-1"
            >
              {loading ? <Spinner size="sm" /> : "Get Started"}
            </button>
          </form>

          <p className="text-zinc-400 text-sm mt-5">
            Already have an account?{" "}
            <Link to="/login" className="text-white font-bold hover:underline">Sign in</Link>
          </p>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="relative z-10 bg-black/60 px-6 md:px-14 py-8 mt-auto border-t border-zinc-900">
        <p className="text-zinc-500 text-xs mb-4">Questions? Call <span className="underline cursor-pointer">000-800-919-1743</span></p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-zinc-600">
          {["FAQ", "Help Centre", "Terms of Use", "Privacy", "Cookie Preferences", "Corporate Information"].map((l) => (
            <span key={l} className="hover:underline cursor-pointer">{l}</span>
          ))}
        </div>
      </div>
    </div>
  );
};