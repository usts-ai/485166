import { motion } from "framer-motion";
import { Category } from "../data/mockData";

interface CategoryPillProps {
  category: Category;
  index: number;
  isActive: boolean;
  onClick: () => void;
}

const CategoryPill = ({ category, index, isActive, onClick }: CategoryPillProps) => {
  return (
    <motion.button
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6 + index * 0.08 }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`flex flex-col items-center gap-2 shrink-0 transition-all duration-300 ${
        isActive ? "opacity-100" : "opacity-70"
      }`}
    >
      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-all duration-300 ${
          isActive
            ? "shadow-lg scale-110"
            : "bg-white shadow-md"
        }`}
        style={{
          backgroundColor: isActive ? category.color : undefined,
          boxShadow: isActive ? `0 8px 24px ${category.color}40` : undefined,
        }}
      >
        {category.emoji}
      </div>
      <span
        className={`text-xs font-medium whitespace-nowrap ${
          isActive ? "text-[#00BFFF] font-semibold" : "text-gray-500"
        }`}
      >
        {category.label}
      </span>
    </motion.button>
  );
};

export default CategoryPill;
