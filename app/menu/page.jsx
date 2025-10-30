"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Confetti from "react-confetti";

export default function MenuPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [showConfetti, setShowConfetti] = useState(false);
  const [addedItem, setAddedItem] = useState(null);
  const router = useRouter();

  const categories = ["All", "Snacks", "Beverages", "Meals"];
  const emojis = ["🍕", "🍔", "🍟", "🥤", "🧁", "🍩", "🍿", "🍦", "🥪", "🍰"];

  const menuItems = [
    { id: 1, name: "Samosa", price: 20, type: "Snacks", image: "/images/samosa.jpeg" },
    { id: 2, name: "Sandwich", price: 40, type: "Snacks", image: "/images/sandwich.jpg" },
    { id: 3, name: "Tea", price: 15, type: "Beverages", image: "/images/tea.jpg" },
    { id: 4, name: "Coffee", price: 25, type: "Beverages", image: "/images/coffee.jpg" },
    { id: 5, name: "Burger", price: 60, type: "Snacks", image: "/images/burger.jpg" },
    { id: 6, name: "Noodles", price: 50, type: "Snacks", image: "/images/noodles.jpg" },
    { id: 7, name: "Cold Drink", price: 30, type: "Beverages", image: "/images/colddrink.jpg" },
    { id: 8, name: "Pasta", price: 70, type: "Snack", image: "/images/pasta.jpg" },
    { id: 9, name: "Thali", price: 200, type: "Meals", image: "/images/thali.jpg" },
    { id: 10, name: "Rajma Rice", price: 60, type: "Meals", image: "/images/rajmarice.jpg" },
    { id: 11, name: "Paneer Biryani", price: 120, type: "Meals", image: "/images/paneer_biryani.jpg" },
    { id: 12, name: "Chole Kulche", price: 80, type: "Meals", image: "/images/cholekulche.jpg" },
    { id: 13, name: "Crispy Corn", price: 60, type: "Snacks", image: "/images/crispycorn.jpg" },
    { id: 14, name: "Lassi", price: 50, type: "Beverages", image: "/images/lassi.jpg" },
  ];

  const filteredItems = menuItems.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || item.type === category)
  );

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
    const qty = {};
    storedCart.forEach((item) => (qty[item.id] = item.quantity));
    setQuantities(qty);
  }, []);

  const incrementQuantity = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] || 1) + 1 }));
  };

  const decrementQuantity = (id) => {
    setQuantities((prev) => {
      const current = prev[id] || 1;
      return { ...prev, [id]: Math.max(1, current - 1) };
    });
  };

  const addToCart = (item) => {
    const quantity = quantities[item.id] || 1;
    const updatedCart = [...cart];
    const index = updatedCart.findIndex((i) => i.id === item.id);

    if (index > -1) updatedCart[index].quantity += quantity;
    else updatedCart.push({ ...item, quantity });

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    setShowConfetti(true);
    setAddedItem(item.id);
    setTimeout(() => setShowConfetti(false), 1500);
    setTimeout(() => setAddedItem(null), 1500);
  };

  const FloatingEmojis = () => {
    const [positions, setPositions] = useState([]);

    useEffect(() => {
      if (typeof window !== "undefined") {
        const pos = Array.from({ length: 40 }, () => ({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          emoji: emojis[Math.floor(Math.random() * emojis.length)],
          size: Math.random() * 40 + 25,
          delay: Math.random() * 5,
          duration: Math.random() * 10 + 8,
        }));
        setPositions(pos);
      }
    }, []);

    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {positions.map((pos, i) => (
          <motion.div
            key={i}
            initial={{ x: pos.x, y: pos.y, opacity: 0.3 }}
            animate={{
              y: [pos.y, pos.y - 60, pos.y, pos.y + 40],
              opacity: [0.3, 0.7, 0.4],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: pos.duration,
              delay: pos.delay,
              ease: "easeInOut",
            }}
            style={{
              position: "absolute",
              fontSize: pos.size,
              zIndex: 0,
            }}
          >
            {pos.emoji}
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-gray-800 bg-gradient-to-br from-[#fff5f5] via-[#ffd6a5] to-[#ffb3b3]">
      <AnimatePresence>{showConfetti && <Confetti gravity={0.4} />}</AnimatePresence>
      <FloatingEmojis />

      {/* 🌟 Title */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center text-6xl sm:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#ff4757] via-[#ff6b6b] to-[#1e90ff] mt-16"
      >
        🍽️ CampusCrave
      </motion.h1>
      <p className="text-center text-gray-700 mt-3 text-lg tracking-wide">
        Fresh • Fast • Fun • Campus Life Reloaded 🌈
      </p>

      {/* 🔍 Search + Categories */}
      <div className="flex flex-col items-center gap-5 mt-10 mb-12 relative z-10">
        <motion.input
          whileFocus={{ scale: 1.08 }}
          type="text"
          placeholder="Search your craving 🍰"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-3/4 sm:w-1/2 p-4 rounded-xl border border-[#ff9f43] bg-white/70 backdrop-blur-md text-gray-800 shadow-md focus:outline-none focus:ring-2 focus:ring-[#ff6b6b]"
        />
        <div className="flex flex-wrap justify-center gap-5">
          {categories.map((cat) => (
            <motion.button
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.95 }}
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold text-md transition-all shadow-sm ${
                category === cat
                  ? "bg-gradient-to-r from-[#ff6b6b] to-[#1e90ff] text-white"
                  : "bg-white text-gray-700 hover:bg-[#ffe5e5]"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </div>

      {/* 🧁 Menu Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-10 pb-20 relative z-10">
        {filteredItems.map((item) => (
          <motion.div key={item.id} whileHover={{ scale: 1.05 }}>
            <Card className="bg-white/80 border border-[#ffd6a5] rounded-2xl overflow-visible shadow-lg hover:shadow-2xl transition-all duration-300 backdrop-blur-md relative">
              <CardContent className="p-5">
                <motion.img
                  whileHover={{ scale: 1.08 }}
                  src={item.image}
                  alt={item.name}
                  className="w-full h-56 object-cover rounded-xl mb-4"
                />
                <div className="flex flex-col items-center">
                  <h2 className="text-2xl font-bold text-[#ff4757] mb-1">{item.name}</h2>
                  <p className="text-lg text-gray-700 mb-3">₹{item.price}</p>
                  <div className="flex items-center mb-4">
                    <Button onClick={() => decrementQuantity(item.id)} className="px-3 py-1 bg-[#1e90ff] text-white rounded-l-lg">-</Button>
                    <span className="px-4 py-1 bg-white border border-gray-300 text-gray-700">
                      {quantities[item.id] || 1}
                    </span>
                    <Button onClick={() => incrementQuantity(item.id)} className="px-3 py-1 bg-[#1e90ff] text-white rounded-r-lg">+</Button>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => addToCart(item)}
                    className="bg-gradient-to-r from-[#ff6b6b] to-[#1e90ff] text-white px-8 py-2 rounded-xl font-bold shadow-md hover:shadow-lg"
                  >
                    Add to Cart 🛒
                  </motion.button>
                </div>
              </CardContent>

              {/* ✅ Popup fixed */}
              <AnimatePresence>
                {addedItem === item.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: -10 }}
                    exit={{ opacity: 0, y: -40 }}
                    transition={{ duration: 0.6 }}
                    className="absolute top-3 right-4 bg-[#daeb82] text-white px-3 py-1 rounded-full text-sm shadow-lg z-50"
                  >
                    ✅ Added to Cart!
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* 🛒 Go to Cart */}
      <div className="text-center pb-16 relative z-10">
        <motion.button
          whileHover={{ scale: 1.1 }}
          onClick={() => router.push("/cart")}
          className="bg-gradient-to-r from-[#ff6b6b] to-[#1e90ff] text-white px-12 py-3 rounded-2xl text-xl font-bold shadow-lg hover:shadow-2xl"
        >
          Go to Cart 🧺
        </motion.button>
      </div>
    </div>
  );
}
