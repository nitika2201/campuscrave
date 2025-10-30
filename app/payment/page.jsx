"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function PaymentPage() {
  const [total, setTotal] = useState(0);
  const [method, setMethod] = useState("");
  const [pickupTime, setPickupTime] = useState("10");
  const router = useRouter();

  useEffect(() => {
    const savedTotal = localStorage.getItem("totalAmount");
    if (savedTotal) {
      setTotal(savedTotal);
    } else {
      router.push("/cart");
    }
  }, [router]);

  const handlePayment = () => {
    if (!method) {
      alert("Please select a payment method!");
      return;
    }

    if (method === "Cash on Delivery") {
      const token = Math.floor(1000 + Math.random() * 9000);
      localStorage.setItem("token", token);
      localStorage.setItem("pickupTime", pickupTime);
      localStorage.removeItem("cart");
      localStorage.removeItem("totalAmount");
      router.push("/token?success=true");
    } else {
      alert(`${method} option coming soon! 💳`);
    }
  };

  const icons = ["💵", "💳", "💰", "🪙", "🏦", "🧾"];

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 text-center p-8">
      {/* Floating Money Icons 💰 */}
      {icons.map((icon, i) => (
        <motion.div
          key={i}
          className="absolute text-3xl opacity-50 select-none"
          style={{
            top: `${10 + i * 12}%`,
            left: `${(i * 17) % 90}%`,
          }}
          animate={{ y: [0, -25, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 7 + i, repeat: Infinity, ease: "easeInOut" }}
        >
          {icon}
        </motion.div>
      ))}

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-extrabold text-orange-600 mb-6 drop-shadow-lg"
      >
        💳 Secure Payment
      </motion.h1>

      {/* Total Amount */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-2xl font-semibold text-gray-800 mb-6 bg-white/70 px-6 py-3 rounded-xl shadow-sm backdrop-blur-md"
      >
        Total Amount:{" "}
        <span className="text-orange-600 font-bold">₹{total}</span>
      </motion.p>

      {/* Pickup Time Selection */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mb-8"
      >
        <label className="text-lg text-gray-700 mr-3 font-medium">
          ⏱️ Pickup Time:
        </label>
        <select
          value={pickupTime}
          onChange={(e) => setPickupTime(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 bg-black/80 backdrop-blur-md focus:ring-2 focus:ring-orange-400 shadow-sm"
        >
          <option value="10">In 45 minutes</option>
          <option value="10">In 10 minutes</option>
          <option value="15">In 15 minutes</option>
          <option value="20">In 20 minutes</option>
          <option value="30">In 30 minutes</option>
        </select>
      </motion.div>

      {/* Payment Options */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="flex flex-col gap-4 mb-10 text-left bg-white/70 p-6 rounded-2xl backdrop-blur-md shadow-lg w-full max-w-md"
      >
        {[
          { value: "UPI", label: "💡 UPI / QR Code" },
          { value: "Card", label: "💳 Credit / Debit Card" },
          { value: "Cash on Delivery", label: "💵 Cash on Delivery" },
        ].map((option, i) => (
          <motion.label
            key={i}
            whileHover={{ scale: 1.03 }}
            className={`flex items-center gap-3 cursor-pointer p-3 rounded-lg transition ${
              method === option.value
                ? "bg-orange-100 border border-orange-300"
                : ""
            }`}
          >
            <input
              type="radio"
              name="payment"
              value={option.value}
              onChange={(e) => setMethod(e.target.value)}
              className="accent-orange-600 scale-125"
            />
            <span className="text-lg text-gray-800 font-medium">
              {option.label}
            </span>
          </motion.label>
        ))}
      </motion.div>

      {/* Confirm Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <motion.button
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 20px rgba(255,165,0,0.6)",
          }}
          whileTap={{ scale: 0.95 }}
          onClick={handlePayment}
          className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white font-semibold px-10 py-3 text-lg rounded-xl shadow-md"
        >
          Confirm Payment 
        </motion.button>
      </motion.div>
    </div>
  );
}
