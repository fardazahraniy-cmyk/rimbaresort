"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Navbar from "../components/navbar";

export default function Gallery() {
  const images = [
    { src: "/images/lobby1.jpg", alt: "Hotel Lobby" },
    { src: "/images/pool1.jpg", alt: "Swimming Pool" },
    { src: "/images/deluxe1.jpg", alt: "Deluxe Room" },
    { src: "/images/restaurant.jpg", alt: "Restaurant" },
    { src: "/images/garden.jpg", alt: "Garden View" },
    { src: "/images/suite1.jpg", alt: "Suite Room" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-100 via-yellow-50 to-yellow-100 text-amber-900">
      {/* Navbar */}
      <Navbar />

      {/* Header */}
      <motion.div
        className="text-center pt-32 pb-16"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl font-bold text-amber-800 mb-4">Gallery</h1>
        <p className="text-lg text-amber-700">
          Explore the beauty and atmosphere of Rimba Resort through our gallery
        </p>
      </motion.div>

      {/* Gallery Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 pb-20"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
          },
        }}
      >
        {images.map((img, index) => (
          <motion.div
            key={index}
            className="relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl cursor-pointer bg-white"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={600}
              height={400}
              className="object-cover w-full h-64"
            />
            <div className="absolute inset-0 bg-amber-800 bg-opacity-0 hover:bg-opacity-40 flex items-center justify-center text-white font-semibold text-lg opacity-0 hover:opacity-100 transition">
              {img.alt}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
