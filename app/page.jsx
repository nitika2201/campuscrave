"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  const floatingEmojis = ["🍕", "🍔", "🍟", "🥤", "🧁", "🍩", "☕", "🥪"];

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-gradient-to-br from-[#fff7e6] via-[#ffe5ec] to-[#d5fefd] text-center">

      {/* 🎈 Floating Emojis Background */}
      {floatingEmojis.map((emoji, i) => (
        <motion.div
          key={i}
          className="absolute text-3xl sm:text-4xl select-none pointer-events-none"
          style={{
            top: `${Math.random() * 90}%`,
            left: `${Math.random() * 90}%`,
          }}
          animate={{
            y: [0, -25, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 8 + Math.random() * 6,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        >
          {emoji}
        </motion.div>
      ))}

      {/* 🌟 Title */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl sm:text-7xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#ff6b6b] via-[#feca57] to-[#48dbfb] drop-shadow-[0_0_20px_rgba(255,150,150,0.5)]"
      >
        CampusCrave 🍴
      </motion.h1>

      {/* ✨ Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-lg sm:text-xl text-gray-700 mt-4 max-w-2xl px-6"
      >
        Experience the future of campus dining — smart, fast & fun! 🚀  
        Order ahead, skip the line, and enjoy every bite.
      </motion.p>

      {/* 🌈 Buttons */}
      <motion.div
        className="mt-12 flex flex-col sm:flex-row gap-5"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.button
          whileHover={{
            scale: 1.1,
            backgroundColor: "#ff6b6b",
            boxShadow: "0 0 15px #ff6b6b",
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => router.push("/menu")}
          className="bg-gradient-to-r from-[#f9686d] to-[#fcc0b0] text-white font-bold px-8 py-3 rounded-xl text-lg shadow-md hover:shadow-xl transition-all"
        >
          🍕 Explore Menu
        </motion.button>

        <motion.button
          whileHover={{
            scale: 1.1,
            backgroundColor: "#feca57",
            boxShadow: "0 0 15px #feca57",
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => router.push("/offers")}
          className="bg-gradient-to-r from-[#f6d365] to-[#fda085] text-white font-bold px-8 py-3 rounded-xl text-lg shadow-md hover:shadow-xl transition-all"
        >
          🎁 Student Offers
        </motion.button>

        <motion.button
          whileHover={{
            scale: 1.1,
            backgroundColor: "#48dbfb",
            boxShadow: "0 0 15px #48dbfb",
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => router.push("/signin")}
          className="bg-gradient-to-r from-[#48dbfb] to-[#1dd1a1] text-white font-bold px-8 py-3 rounded-xl text-lg shadow-md hover:shadow-xl transition-all"
        >
          🎓 Sign In 
        </motion.button>
      </motion.div>

      {/* 🪩 Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 text-gray-700 text-sm"
      >
        © 2025 CampusCrave | Crafted with 💖 by Nitika & Parul
      </motion.footer>
    </div>
  );
}
