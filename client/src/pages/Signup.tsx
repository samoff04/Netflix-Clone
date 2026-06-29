import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Spinner } from "@/components/ui/Spinner";
import toast from "react-hot-toast";

export const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) { toast.error("Password must be at least 6 characters"); return; }
    setLoading(true);
    try { await signUp(email, password, name); }
    catch (err: unknown) { toast.error(err instanceof Error ? err.message : "Signup failed"); }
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
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-black text-white mb-2">Create Account</h1>
          <p className="text-zinc-400 text-sm mb-8">Join Netflix today. Cancel anytime.</p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input type="text" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required
              className="w-full px-4 py-4 bg-zinc-800 border border-zinc-700 rounded text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-400 text-sm" />
            <input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} required
              className="w-full px-4 py-4 bg-zinc-800 border border-zinc-700 rounded text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-400 text-sm" />
            <div className="relative">
              <input type={show ? "text" : "password"} placeholder="Add a password" value={password} onChange={(e) => setPassword(e.target.value)} required
                className="w-full px-4 py-4 bg-zinc-800 border border-zinc-700 rounded text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-400 text-sm pr-12" />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition-colors">
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <button type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-bold py-3.5 rounded text-base transition-colors mt-2">
              {loading ? <Spinner size="sm" /> : "Get Started"}
            </button>
          </form>
          <p className="text-zinc-500 text-sm mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-white hover:underline font-medium">Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};