import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="flex items-center justify-center py-4">
      <motion.div
        className="w-8 h-8 border-4 border-t-transparent border-purple-500 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.7, ease: "linear" }}
      />
    </div>
  );
}
