"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function TokenPage() {
  const [token, setToken] = useState(null);
  const [pickupTime, setPickupTime] = useState("10");
  const [message, setMessage] = useState("");
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    const params = new URLSearchParams(window.location.search);
    const success = params.get("success");

    if (!success) {
      setMessage(" Uh-oh! Payment wasn’t completed. Head back to your cart to finish up.");
      return;
    }

    const savedToken = localStorage.getItem("token");
    const savedTime = localStorage.getItem("pickupTime");

    if (savedToken) setToken(savedToken);
    if (savedTime) setPickupTime(savedTime);
  }, []);

  if (!mounted)
    return (
      <div className="flex justify-center items-center min-h-screen bg-pink-100 text-2xl font-semibold text-pink-600">
        Loading...
      </div>
    );

  const confettiEmojis = ["💸", "🍔", "🍟", "🥤", "✨", "🧁", "🍕"];

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen  text-gray-800 bg-gradient-to-br from-[#fff7e6] via-[#ffe5d9] to-[#ffd6a5]">

      {/* Soft floating confetti background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {confettiEmojis.map((emoji, i) => (
          <motion.div
            key={i}
            initial={{
              x: Math.random() * window.innerWidth,
              y: -100,
              opacity: 0,
              rotate: Math.random() * 360,
            }}
            animate={{
              y: [0, window.innerHeight + 100],
              opacity: [0.5, 0.8, 0],
              rotate: [0, 360],
              x: [
                Math.random() * window.innerWidth - 50,
                Math.random() * window.innerWidth + 50,
              ],
            }}
            transition={{
              duration: 10 + Math.random() * 6,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut",
            }}
            className="absolute text-3xl"
          >
            {emoji}
          </motion.div>
        ))}
      </div>

      {message ? (
        <>
          <h1 className="text-4xl font-bold text-pink-700 mb-4 z-10">{message}</h1>
          <Button
            className="bg-blue-400 hover:bg-pink-700 text-white px-6 py-3 rounded-lg text-lg z-10"
            onClick={() => router.push("/cart")}
          >
            Go to Cart 🍴
          </Button>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl px-10 py-12 max-w-lg"
        >
          <h1 className="text-5xl font-extrabold text-pink-700 mb-6">
            🎉 Order Confirmed!
          </h1>
          <p className="text-xl text-gray-700 mb-3">Your Token Number is:</p>
          <div className="text-6xl font-bold text-pink-600 mb-4 drop-shadow-md">
            {token}
          </div>
          <p className="text-lg text-gray-800 mb-6">
            Pickup your order in{" "}
            <span className="font-semibold">{pickupTime}</span> minutes ⏱️
          </p>
          <p className="text-gray-700 mb-8 italic">
            Thank you for ordering from{" "}
            <span className="text-pink-600 font-semibold">CUCMS</span> 💗
          </p>
          <Button
            className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-lg text-lg shadow-md"
            onClick={() => router.push("/")}
          >
            Back to Home 🏠
          </Button>
        </motion.div>
      )}
    </div>
  );
}
