import { motion } from "framer-motion";

export const Spinner = ({ size = "md" }: { size?: "sm" | "md" | "lg" }) => {
  const s = { sm: "w-5 h-5", md: "w-9 h-9", lg: "w-16 h-16" }[size];
  return (
    <motion.div
      className={`${s} rounded-full border-2 border-zinc-700 border-t-red-600`}
      animate={{ rotate: 360 }}
      transition={{ duration: 0.75, repeat: Infinity, ease: "linear" }}
    />
  );
};