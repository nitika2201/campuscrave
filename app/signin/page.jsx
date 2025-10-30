"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const floatingEmojis = ["🍕", "🍔", "🍟", "🥤", "🧁", "🍩", "☕", "🥪"];

  const handleSignIn = (e) => {
    e.preventDefault();
    // 🔒 Simple placeholder login logic
    if (email && password) {
      alert("Welcome back to CampusCrave, foodie! 😋");
      router.push("/menu");
    } else {
      alert("Please fill in both fields!");
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-gradient-to-br from-[#fff7e6] via-[#ffe5ec] to-[#d5fefd] text-center">

      {/* 🍔 Floating Emojis Background */}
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

      {/* 🧁 Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-2xl shadow-2xl w-[90%] sm:w-[400px]"
      >
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#ff6b6b] via-[#feca57] to-[#48dbfb] mb-6"
        >
           Sign In
        </motion.h1>

        <form onSubmit={handleSignIn} className="flex flex-col gap-5">
          <motion.input
            whileFocus={{ scale: 1.05, boxShadow: "0 0 10px #ff9f43" }}
            type="email"
            placeholder="Enter your campus email 📧"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded-xl border border-gray-300 focus:outline-none text-gray-700"
          />
          <motion.input
            whileFocus={{ scale: 1.05, boxShadow: "0 0 10px #48dbfb" }}
            type="password"
            placeholder="Enter your password 🔐"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 rounded-xl border border-gray-300 focus:outline-none text-gray-700"
          />

          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 15px #48dbfb",
              backgroundColor: "#1dd1a1",
            }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="bg-gradient-to-r from-[#48dbfb] to-[#1dd1a1] text-white font-bold py-3 rounded-xl text-lg shadow-md"
          >
            Sign In 🚀
          </motion.button>
        </form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-gray-600 text-sm mt-4"
        >
          New user? <span className="text-[#ff6b6b] font-semibold cursor-pointer hover:underline" onClick={() => router.push("/signup")}>Create an account</span>
        </motion.p>

        <motion.button
          whileHover={{
            scale: 1.05,
            backgroundColor: "#ff9a9e",
            boxShadow: "0 0 15px #ff6b6b",
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => router.push("/")}
          className="mt-5 bg-gradient-to-r from-[#ff9a9e] to-[#fad0c4] text-white font-semibold px-6 py-2 rounded-xl shadow-md"
        >
          ⬅️ Back to Home
        </motion.button>
      </motion.div>

      {/* 🪩 Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 text-gray-700 text-sm"
      >
        © 2025 CampusCrave | Crafted with 💖 by Nitika & Parul
      </motion.footer>
    </div>
  );
}
