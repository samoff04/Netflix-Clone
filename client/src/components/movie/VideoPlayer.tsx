import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize, SkipBack, SkipForward, ArrowLeft, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useContinue } from "@/hooks/useContinue";
import type { OmdbMovie } from "@/types/movie";

const SAMPLE_VIDEO = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

export const VideoPlayer = ({ movie }: { movie: OmdbMovie }) => {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [quality, setQuality] = useState("Auto");

  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const navigate = useNavigate();
  const { updateProgress } = useContinue();

  const resetTimer = useCallback(() => {
    setShowControls(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShowControls(false), 3500);
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => setProgress(v.currentTime);
    const onMeta = () => setDuration(v.duration);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("loadedmetadata", onMeta);
    return () => { v.removeEventListener("timeupdate", onTime); v.removeEventListener("loadedmetadata", onMeta); };
  }, []);

  useEffect(() => {
    if (!playing || progress < 5) return;
    const id = setInterval(() => {
      updateProgress({ imdb_id: movie.imdbID, title: movie.Title, poster: movie.Poster !== "N/A" ? movie.Poster : "", year: movie.Year, progress, duration });
    }, 8000);
    return () => clearInterval(id);
  }, [playing, progress, duration]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    playing ? videoRef.current.pause() : videoRef.current.play();
    setPlaying(!playing);
  };

  const fmt = (s: number) => {
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = Math.floor(s % 60);
    return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}` : `${m}:${String(sec).padStart(2, "0")}`;
  };

  const pct = duration ? (progress / duration) * 100 : 0;

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-black" onMouseMove={resetTimer} onClick={togglePlay}>
      <video ref={videoRef} src={SAMPLE_VIDEO} className="w-full h-full object-contain"
        muted={muted} onEnded={() => setPlaying(false)} />

      {!playing && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <Play size={36} className="text-white fill-white ml-1" />
          </div>
        </div>
      )}

      <AnimatePresence>
        {showControls && (
          <motion.div className="absolute inset-0 flex flex-col justify-between"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}>
            <div className="bg-gradient-to-b from-black/70 to-transparent px-6 py-5">
              <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-white hover:text-zinc-300 transition-colors">
                <ArrowLeft size={20} /> <span className="font-semibold">{movie.Title}</span>
              </button>
            </div>
            <div className="bg-gradient-to-t from-black/90 to-transparent px-6 py-5">
              <div className="mb-3">
                <div className="relative h-1 bg-zinc-600 rounded-full cursor-pointer group">
                  <div className="absolute left-0 top-0 h-full bg-red-600 rounded-full transition-all" style={{ width: `${pct}%` }} />
                  <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" style={{ left: `${pct}%`, transform: "translateX(-50%) translateY(-50%)" }} />
                  <input type="range" min={0} max={duration || 100} value={progress}
                    onChange={(e) => { const v = Number(e.target.value); if (videoRef.current) videoRef.current.currentTime = v; setProgress(v); }}
                    className="absolute inset-0 w-full opacity-0 cursor-pointer h-full" />
                </div>
                <div className="flex justify-between text-xs text-zinc-400 mt-1">
                  <span>{fmt(progress)}</span><span>{fmt(duration)}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button onClick={togglePlay} className="text-white hover:text-zinc-300 transition-colors">
                    {playing ? <Pause size={26} fill="white" /> : <Play size={26} fill="white" />}
                  </button>
                  <button onClick={() => { if (videoRef.current) videoRef.current.currentTime -= 10; }} className="text-white hover:text-zinc-300 transition-colors">
                    <SkipBack size={22} />
                  </button>
                  <button onClick={() => { if (videoRef.current) videoRef.current.currentTime += 10; }} className="text-white hover:text-zinc-300 transition-colors">
                    <SkipForward size={22} />
                  </button>
                  <div className="flex items-center gap-2">
                    <button onClick={() => { setMuted(!muted); if (videoRef.current) videoRef.current.muted = !muted; }} className="text-white hover:text-zinc-300 transition-colors">
                      {muted ? <VolumeX size={22} /> : <Volume2 size={22} />}
                    </button>
                    <input type="range" min={0} max={1} step={0.05} value={muted ? 0 : volume}
                      onChange={(e) => { const v = Number(e.target.value); setVolume(v); setMuted(v === 0); if (videoRef.current) videoRef.current.volume = v; }}
                      className="w-20 accent-white cursor-pointer" />
                  </div>
                  <span className="text-white text-sm font-medium hidden md:block">{movie.Title}</span>
                </div>
                <div className="flex items-center gap-3 relative">
                  <div className="relative">
                    <button onClick={(e) => { e.stopPropagation(); setShowSettings(!showSettings); }} className="text-white hover:text-zinc-300 transition-colors">
                      <Settings size={22} />
                    </button>
                    {showSettings && (
                      <div className="absolute bottom-10 right-0 bg-zinc-900 border border-zinc-700 rounded-lg p-3 w-36" onClick={(e) => e.stopPropagation()}>
                        <p className="text-zinc-500 text-xs uppercase tracking-wider mb-2">Quality</p>
                        {["Auto", "1080p", "720p", "480p"].map((q) => (
                          <button key={q} onClick={() => { setQuality(q); setShowSettings(false); }}
                            className={`block w-full text-left text-sm px-2 py-1.5 rounded hover:bg-zinc-800 transition-colors ${quality === q ? "text-white font-semibold" : "text-zinc-400"}`}>
                            {q}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <button onClick={() => { if (!fullscreen) containerRef.current?.requestFullscreen(); else document.exitFullscreen(); setFullscreen(!fullscreen); }} className="text-white hover:text-zinc-300 transition-colors">
                    {fullscreen ? <Minimize size={22} /> : <Maximize size={22} />}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};