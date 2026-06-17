import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MobileHeader from "../components/MobileHeader";
import SearchBar from "../components/SearchBar";
import LoyaltyCard from "../components/LoyaltyCard";
import CategoryPill from "../components/CategoryPill";
import EventCard from "../components/EventCard";
import NearbyActivityItem from "../components/NearbyActivityItem";
import BottomNav from "../components/BottomNav";
import { categories, featuredEvents, nearbyActivities } from "../data/mockData";

const HomePage = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="min-h-screen bg-[#F0FAFA] flex items-start justify-center">
      <div className="w-full max-w-md min-h-screen relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
            }}
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
            className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#40E0D0]/20 blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -20, 0],
              y: [0, 30, 0],
            }}
            transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
            className="absolute top-40 -left-16 w-48 h-48 rounded-full bg-[#00BFFF]/15 blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="absolute bottom-60 right-0 w-40 h-40 rounded-full bg-[#FFA500]/10 blur-3xl"
          />
        </div>

        <div className="relative z-10 bg-gradient-to-b from-[#00BFFF] via-[#40E0D0] to-[#F0FAFA] rounded-b-[2.5rem]">
          <MobileHeader />
          <SearchBar />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="px-5 pb-6"
          >
            <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              Découvrez la vie
              <br />
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="bg-gradient-to-r from-[#FFA500] to-[#DEB887] bg-clip-text text-transparent"
              >
                locale autour de vous
              </motion.span>
            </h1>
            <p className="text-sm text-white/70 mt-2">
              Événements, activités et expériences uniques près de chez vous
            </p>
          </motion.div>
        </div>

        <div className="relative z-10 -mt-2 pb-28">
          <LoyaltyCard />

          <section className="mb-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="flex items-center justify-between px-5 mb-4"
            >
              <h2 className="text-lg font-bold text-gray-800">Catégories</h2>
              <motion.button
                whileHover={{ x: 3 }}
                className="text-sm font-medium text-[#00BFFF] flex items-center gap-1"
              >
                Tout voir
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </motion.div>

            <div className="flex gap-4 overflow-x-auto px-5 pb-2 scrollbar-hide">
              {categories.map((cat, i) => (
                <CategoryPill
                  key={cat.id}
                  category={cat}
                  index={i}
                  isActive={activeCategory === cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                />
              ))}
            </div>
          </section>

          <section className="mb-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
              className="flex items-center justify-between px-5 mb-4"
            >
              <div>
                <h2 className="text-lg font-bold text-gray-800">À la une</h2>
                <p className="text-xs text-gray-400 mt-0.5">Sélection personnalisée pour vous</p>
              </div>
              <div className="flex gap-1">
                {[0, 1, 2].map((dot) => (
                  <motion.div
                    key={dot}
                    animate={{ opacity: dot === 0 ? 1 : 0.3, scale: dot === 0 ? 1.2 : 1 }}
                    className="w-2 h-2 rounded-full bg-[#40E0D0]"
                  />
                ))}
              </div>
            </motion.div>

            <div className="flex gap-4 overflow-x-auto px-5 pb-2 scrollbar-hide">
              <AnimatePresence>
                {featuredEvents.map((event, i) => (
                  <EventCard key={event.id} event={event} index={i} />
                ))}
              </AnimatePresence>
            </div>
          </section>

          <section className="px-5">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.75 }}
              className="flex items-center justify-between mb-4"
            >
              <div>
                <h2 className="text-lg font-bold text-gray-800">Près de vous</h2>
                <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#40E0D0] animate-pulse" />
                  Géolocalisation active
                </p>
              </div>
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.4 }}
                className="w-9 h-9 rounded-xl bg-white shadow-md flex items-center justify-center"
              >
                <svg className="w-4 h-4 text-[#00BFFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </motion.div>
            </motion.div>

            <div className="flex flex-col gap-3">
              {nearbyActivities.map((activity, i) => (
                <NearbyActivityItem key={activity.id} activity={activity} index={i} />
              ))}
            </div>
          </section>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="mx-5 mt-6 p-4 rounded-2xl bg-gradient-to-r from-[#40E0D0]/10 to-[#00BFFF]/10 border border-[#40E0D0]/20 flex items-center gap-3"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#40E0D0] to-[#00BFFF] flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-800">Carte interactive</p>
              <p className="text-xs text-gray-500">Explorez les événements sur la carte</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-white text-xs font-bold"
            >
              Ouvrir
            </motion.button>
          </motion.div>
        </div>

        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
};

export default HomePage;
