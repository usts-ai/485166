import { motion } from "framer-motion";
import { Event } from "../data/mockData";

interface EventCardProps {
  event: Event;
  index: number;
}

const EventCard = ({ event, index }: EventCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.7 + index * 0.15, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="relative shrink-0 w-[280px] sm:w-[300px] rounded-3xl overflow-hidden shadow-xl shadow-black/15 group cursor-pointer"
    >
      <div className="relative h-44 overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6 }}
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 + index * 0.1 }}
          className="absolute top-3 left-3 flex gap-2"
        >
          <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold text-gray-800 uppercase tracking-wide">
            {event.category}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#FFA500]/90 backdrop-blur-sm text-[10px] font-bold text-white flex items-center gap-1">
            +{event.points} pts
          </span>
        </motion.div>

        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-white font-bold text-lg leading-tight mb-1 line-clamp-2">
            {event.title}
          </h3>
          <div className="flex items-center gap-2 text-white/80 text-xs">
            <span>{event.date} · {event.time}</span>
            <span>·</span>
            <span>{event.distance}</span>
          </div>
        </div>
      </div>

      <div className="bg-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-3.5 h-3.5 ${i < Math.floor(event.rating) ? "text-[#FFA500]" : "text-gray-200"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-gray-500 font-medium">
            {event.rating} ({event.reviews})
          </span>
        </div>
        <motion.span
          whileHover={{ scale: 1.05 }}
          className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-white text-sm font-bold"
        >
          {event.price}
        </motion.span>
      </div>
    </motion.div>
  );
};

export default EventCard;
