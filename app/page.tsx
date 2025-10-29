"use client";

import { motion } from "framer-motion";
import Navbar from "./components/navbar";
import Image from "next/image";

export default function Home() {
  const scrollToSection = () => {
    const section = document.getElementById("about");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  const rooms = [
    {
      name: "Deluxe Room",
      price: 500000,
      images: ["/images/deluxe1.jpg", "/images/deluxe2.jpg"],
      desc: "A cozy double bed room with elegant interiors and garden view.",
    },
    {
      name: "Suite Room",
      price: 1000000,
      images: ["/images/suite1.jpg", "/images/suite2.jpg"],
      desc: "Spacious suite with king-size bed, balcony, and private lounge.",
    },
    {
      name: "Standard Room",
      price: 300000,
      images: ["/images/standard1.jpg", "/images/standard2.jpg"],
      desc: "Simple and comfortable single bed room ideal for solo travelers.",
    },
  ];

  return (
    <main className="relative flex flex-col bg-amber-50 text-amber-900">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden">
        <Image
          src="/images/resort-bg.jpg"
          alt="Rimba Resort"
          fill
          priority
          className="object-cover brightness-75"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 px-6"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg">
            Welcome to Rimba Resort
          </h1>
          <p className="mt-4 text-lg text-gray-200">
            Experience tranquility surrounded by nature 🌿
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToSection}
            transition={{ type: "spring", stiffness: 300 }}
            className="mt-8 px-8 py-3 bg-amber-400 text-amber-900 font-semibold rounded-full shadow-lg hover:bg-amber-500 transition"
          >
            Explore Rooms
          </motion.button>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-amber-50 via-amber-100 to-amber-200"
      >
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl font-bold mb-4 text-amber-900"
        >
          About Our Hotel
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="max-w-2xl text-lg text-amber-800 leading-relaxed"
        >
          Rimba Resort is designed for those seeking harmony between comfort and
          nature. Surrounded by lush tropical forest, our resort features modern
          rooms with a warm touch of Indonesian culture. Discover the art of
          relaxation with our spa, private pools, and natural dining experience.
        </motion.p>
      </section>

      {/* ROOMS PREVIEW */}
      <section className="min-h-screen bg-gradient-to-b from-amber-200 to-amber-300 flex flex-col items-center justify-center px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl font-bold mb-6 text-amber-900"
        >
          Our Rooms
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl items-stretch">
          {rooms.map((room, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col h-full"
            >
              <div className="relative h-56">
                <Image
                  src={room.images[0]}
                  alt={room.name}
                  fill
                  className="object-cover rounded-t-2xl"
                />
              </div>

              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-semibold text-xl">{room.name}</h3>
                  <p className="text-gray-600 mt-2 text-sm">{room.desc}</p>
                  <p className="text-gray-700 mt-2 font-medium">
                    Price: IDR {room.price.toLocaleString()}
                  </p>
                </div>
                <motion.a
                  href={`/checkout?name=${encodeURIComponent(
                    room.name
                  )}&price=${room.price}&img=${encodeURIComponent(room.images[0])}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="mt-4 px-4 py-2 bg-amber-400 text-amber-900 font-semibold rounded-full shadow hover:bg-amber-500 transition"
                >
                  Book Now
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.a
          href="/rooms"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="mt-10 px-8 py-3 bg-amber-500 text-white font-semibold rounded-full shadow-md hover:bg-amber-600 transition"
        >
          View All Rooms
        </motion.a>
      </section>
    </main>
  );
}
