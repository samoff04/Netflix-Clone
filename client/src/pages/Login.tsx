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
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try { await signIn(email, password); }
    catch (err: unknown) { toast.error(err instanceof Error ? err.message : "Sign in failed"); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col" style={{
      backgroundImage: "url(https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=1920&q=60)",
      backgroundSize: "cover", backgroundPosition: "center",
    }}>
      <div className="absolute inset-0 bg-black/60" />
      <nav className="relative z-10 px-6 md:px-16 py-5">
        <Link to="/"><span className="text-red-600 text-3xl font-black tracking-tighter">NETFLIX</span></Link>
      </nav>
      <div className="relative z-10 flex-1 flex items-center justify-center px-4">
        <motion.div className="w-full max-w-md bg-black/80 backdrop-blur rounded-xl p-8 md:p-12"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <h1 className="text-3xl font-black text-white mb-8">Sign In</h1>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input type="email" placeholder="Email or mobile number" value={email} onChange={(e) => setEmail(e.target.value)} required
              className="w-full px-4 py-4 bg-zinc-800 border border-zinc-700 rounded text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-400 text-sm" />
            <div className="relative">
              <input type={show ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required
                className="w-full px-4 py-4 bg-zinc-800 border border-zinc-700 rounded text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-400 text-sm pr-12" />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition-colors">
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <button type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-bold py-3.5 rounded text-base transition-colors mt-2">
              {loading ? <Spinner size="sm" /> : "Sign In"}
            </button>
          </form>
          <div className="flex items-center justify-between mt-4 text-sm">
            <label className="flex items-center gap-2 text-zinc-400 cursor-pointer">
              <input type="checkbox" className="accent-zinc-500" /> Remember me
            </label>
            <span className="text-zinc-400 hover:underline cursor-pointer">Need help?</span>
          </div>
          <p className="text-zinc-500 text-sm mt-8">
            New to Netflix?{" "}
            <Link to="/signup" className="text-white hover:underline font-medium">Sign up now</Link>
          </p>
          <p className="text-zinc-600 text-xs mt-4">
            This page is protected by Google reCAPTCHA to ensure you're not a bot.
          </p>
        </motion.div>
      </div>
    </div>
  );
};