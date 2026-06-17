import { motion } from "framer-motion";
import { NearbyActivity } from "../data/mockData";

interface NearbyActivityItemProps {
  activity: NearbyActivity;
  index: number;
}

const NearbyActivityItem = ({ activity, index }: NearbyActivityItemProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 + index * 0.1, duration: 0.4 }}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
      className="flex items-center gap-3.5 p-3 rounded-2xl bg-white shadow-md shadow-black/5 cursor-pointer group"
    >
      <div className="relative w-16 h-16 rounded-2xl overflow-hidden shrink-0">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
          src={activity.image}
          alt={activity.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-800 text-sm truncate">{activity.title}</h4>
        <p className="text-xs text-gray-400 mt-0.5">{activity.type}</p>
        <div className="flex items-center gap-3 mt-1.5">
          <span className="text-xs text-[#40E0D0] font-medium flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {activity.distance}
          </span>
          <span className="text-xs text-gray-400 flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {activity.attendees}
          </span>
        </div>
      </div>

      <motion.div
        whileHover={{ scale: 1.08 }}
        className="shrink-0 px-3 py-2 rounded-xl bg-gray-50 text-sm font-bold text-[#00BFFF] group-hover:bg-gradient-to-r group-hover:from-[#40E0D0] group-hover:to-[#00BFFF] group-hover:text-white transition-all duration-300"
      >
        {activity.price}
      </motion.div>
    </motion.div>
  );
};

export default NearbyActivityItem;
