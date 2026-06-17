import { motion } from "framer-motion";
import { userLocation } from "../data/mockData";

const MobileHeader = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex items-center justify-between px-5 pt-12 pb-4"
    >
      <div className="flex flex-col gap-1">
        <motion.span
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xs font-medium text-white/70 tracking-wide uppercase"
        >
          Bonjour, Marie 👋
        </motion.span>
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35 }}
          className="flex items-center gap-1.5"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-[#40E0D0] animate-pulse" />
          <span className="text-sm font-semibold text-white">{userLocation}</span>
          <motion.svg
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.3 }}
            className="w-4 h-4 text-[#40E0D0]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </motion.svg>
        </motion.div>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center"
        aria-label="Notifications"
      >
        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#FFA500] text-[10px] font-bold text-white flex items-center justify-center"
        >
          3
        </motion.span>
      </motion.button>
    </motion.header>
  );
};

export default MobileHeader;
