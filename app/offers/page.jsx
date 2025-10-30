"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function OffersPage() {
  const router = useRouter();

  const emojis = ["🎁", "🍕", "🧋", "🎉", "🍔", "🥤", "🌸", "💖"];

  const offers = [
    {
      title: "Buy 1 Get 1 Free 🍕",
      description: "Every Friday! Grab two pizzas for the price of one.",
      color: "#ff8fab",
    },
    {
      title: "20% Off Student Combos 🎓",
      description: "Show your student ID and get 20% off on any combo meal.",
      color: "#ffb3c6",
    },
    {
      title: "Free Drink on Orders Above ₹299 🧋",
      description: "Enjoy a refreshing beverage with your big meal!",
      color: "#ffc2d1",
    },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen text-center overflow-hidden bg-gradient-to-br from-[#fff0f3] via-[#ffe5ec] to-[#fff5f7] px-4">
      {/* Floating emojis */}
      <div className="absolute inset-0 overflow-hidden">
        {emojis.map((emoji, index) => (
          <motion.div
            key={index}
            className="absolute text-3xl select-none"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -25, 0],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
              delay: Math.random() * 3,
            }}
          >
            {emoji}
          </motion.div>
        ))}
      </div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-extrabold text-[#ff5d8f] drop-shadow-md z-10"
      >
        🎓 Student Offers
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-gray-700 mt-3 max-w-2xl z-10"
      >
        Exclusive deals crafted just for students! Save more and enjoy your favorite meals 🍔🍕🧋
      </motion.p>

      {/* Offer Cards */}
      <div className="grid md:grid-cols-3 gap-6 mt-10 z-10">
        {offers.map((offer, index) => (
          <motion.div
            key={index}
            whileHover={{
              scale: 1.05,
              boxShadow: `0 0 20px ${offer.color}`,
            }}
            className="bg-white bg-opacity-70 backdrop-blur-lg rounded-2xl p-6 shadow-md border border-white/30"
            style={{ borderTop: `4px solid ${offer.color}` }}
          >
            <h2 className="text-2xl font-bold mb-2 text-[#ff5d8f]">
              {offer.title}
            </h2>
            <p className="text-gray-600">{offer.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Back Button */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-12 z-10"
      >
        <Button
          onClick={() => router.back()}
          className="bg-gradient-to-r from-[#ff5d8f] to-[#ff8fab] text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition transform"
        >
         Back to Home
        </Button>
      </motion.div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 text-gray-600 text-sm z-10"
      >
        © 2025 CampusCrave | Student Offers crafted with 💖
      </motion.footer>
    </div>
  );
}
