import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Spinner } from "@/components/ui/Spinner";
import toast from "react-hot-toast";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { toast.error("Please fill all fields"); return; }
    setLoading(true);
    try { await signIn(email, password); }
    catch (err: unknown) { toast.error(err instanceof Error ? err.message : "Sign in failed"); }
    finally { setLoading(false); }
  };

  return (
    <div className="relative min-h-screen bg-black overflow-hidden flex flex-col">

      {/* Background — dark cinema room with red glow like real Netflix */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=60"
          alt=""
          className="w-full h-full object-cover opacity-30"
          style={{ filter: "blur(2px)" }}
        />
        {/* Red tint overlay at bottom */}
        <div className="absolute inset-0" style={{
          background: "linear-gradient(to top, rgba(80,0,0,0.6) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.5) 100%)"
        }} />
        {/* Red light glow center-bottom like screenshots */}
        <div className="absolute bottom-0 left-0 right-0 h-64" style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(180,0,0,0.35) 0%, transparent 100%)"
        }} />
      </div>

      {/* NETFLIX blurred behind form — exactly like screenshots */}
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

      {/* Form — floating center, no card/box */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4">
        <motion.div
          className="w-full max-w-sm"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <h1 className="text-white text-3xl md:text-4xl font-black mb-6" style={{ fontFamily: "Arial Black, sans-serif" }}>
            Sign In
          </h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Email or mobile number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              className="w-full px-4 py-4 rounded text-white placeholder-zinc-400 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-400"
              style={{ background: "rgba(50,50,50,0.85)" }}
            />
            <div className="relative">
              <input
                type={show ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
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
              {loading ? <Spinner size="sm" /> : "Sign In"}
            </button>
          </form>

          <div className="flex items-center justify-between mt-4">
            <label className="flex items-center gap-2 text-zinc-400 text-sm cursor-pointer select-none">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 accent-zinc-500 cursor-pointer"
              />
              Remember me
            </label>
            <span className="text-zinc-400 text-sm hover:underline cursor-pointer">Need help?</span>
          </div>

          <p className="text-zinc-400 text-sm mt-6">
            New to Netflix?{" "}
            <Link to="/signup" className="text-white font-bold hover:underline">Sign up now</Link>
          </p>

          <p className="text-zinc-600 text-xs mt-5 leading-relaxed">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.{" "}
            <span className="text-blue-500 hover:underline cursor-pointer">Learn more.</span>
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