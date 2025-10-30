"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const handleRemove = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const handlePayment = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    localStorage.setItem("totalAmount", total);
    router.push("/payment");
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#fdfbfb] via-[#ebedee] to-[#fef5f5] p-8">
      
      {/* Floating Food Emojis 🍕🍟🍩 */}
      {["🍕", "🍔", "🍟", "🥤", "🍩", "🥪", "🧁"].map((emoji, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl opacity-50 select-none"
          style={{
            top: `${10 + i * 10}%`,
            left: `${(i * 13) % 90}%`,
          }}
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
        >
          {emoji}
        </motion.div>
      ))}

      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-extrabold text-center text-orange-700 mb-10 drop-shadow-md"
      >
        🛒 Your Cart
      </motion.h1>

      {cart.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center text-lg text-gray-700"
        >
          Your cart is empty. Go back to{" "}
          <a href="/menu" className="text-orange-600 font-semibold hover:underline">
            Menu
          </a>
          .
        </motion.p>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {cart.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="backdrop-blur-lg bg-white/70 shadow-lg rounded-2xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-orange-100">
                <CardContent className="p-5 flex flex-col items-center space-y-3">
                  <motion.img
                    src={item.image}
                    alt={item.name}
                    className="w-40 h-40 object-cover rounded-xl shadow-md"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                  <h2 className="text-xl font-semibold text-gray-800">{item.name}</h2>
                  <p className="text-gray-600 text-lg">
                    ₹{item.price} × {item.quantity}
                  </p>
                  <Button
                    className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-5 py-2 rounded-xl font-medium shadow-md"
                    onClick={() => handleRemove(item.id)}
                  >
                    Remove ❌
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      {cart.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Total: ₹{total}
          </h2>
          <motion.button
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 20px rgba(255,165,0,0.6)",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePayment}
            className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-8 py-3 text-lg rounded-xl font-semibold shadow-md"
          >
            Pay Now 💳
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}
