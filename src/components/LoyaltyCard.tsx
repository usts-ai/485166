import { motion } from "framer-motion";
import { loyaltyLevel, loyaltyPoints, nextReward } from "../data/mockData";

const LoyaltyCard = () => {
  const progress = ((1500 - nextReward) / 1500) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="px-5 mb-6"
    >
      <motion.div
        whileHover={{ y: -2 }}
        className="relative overflow-hidden rounded-3xl p-5 bg-gradient-to-br from-[#FFA500] via-[#FF8C00] to-[#DEB887] shadow-xl shadow-orange-500/20"
      >
        <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-white/10 blur-xl" />

        <div className="relative z-10">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-xs font-medium text-white/80 uppercase tracking-wider">Fidélité</p>
              <p className="text-lg font-bold text-white mt-0.5">Niveau {loyaltyLevel}</p>
            </div>
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="text-3xl"
            >
              ⭐
            </motion.div>
          </div>

          <div className="flex items-end gap-2 mb-3">
            <motion.span
              key={loyaltyPoints}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-4xl font-black text-white"
            >
              {loyaltyPoints.toLocaleString("fr-FR")}
            </motion.span>
            <span className="text-sm font-medium text-white/80 mb-1.5">points</span>
          </div>

          <div className="mb-2">
            <div className="h-2.5 rounded-full bg-white/25 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
                className="h-full rounded-full bg-white shadow-sm"
              />
            </div>
          </div>
          <p className="text-xs text-white/80">
            Plus que <span className="font-bold text-white">{nextReward} pts</span> pour une récompense exclusive
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LoyaltyCard;
