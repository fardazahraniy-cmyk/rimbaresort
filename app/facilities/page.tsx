"use client";

import Navbar from "../components/navbar";
import Image from "next/image";
import { motion } from "framer-motion";

export default function FacilitiesPage() {
  const facilities = [
    {
      name: "Infinity Pool",
      desc: "Enjoy a breathtaking view while relaxing in our infinity pool surrounded by lush tropical forest.",
      img: "/images/pool1.jpg",
    },
    {
      name: "Spa & Wellness",
      desc: "Rejuvenate your body and mind with our traditional Balinese spa treatments and aromatherapy sessions.",
      img: "/images/spa.jpg",
    },
    {
      name: "Restaurant & Lounge",
      desc: "Savor authentic Indonesian dishes made with fresh local ingredients at our open-air restaurant.",
      img: "/images/restaurant.jpg",
    },
    {
      name: "Adventure Trails",
      desc: "Explore nature with guided jungle walks, cycling paths, and sunrise hikes designed for all levels.",
      img: "/images/trail.jpg",
    },
    {
      name: "Private Beach",
      desc: "Unwind on our secluded white-sand beach, perfect for sunbathing or watching the sunset.",
      img: "/images/beach.jpg",
    },
    {
      name: "Yoga Pavilion",
      desc: "Find your inner peace in our serene yoga pavilion facing the forest and ocean breeze.",
      img: "/images/yoga.jpg",
    },
  ];

  return (
    <main className="bg-gradient-to-b from-yellow-50 to-amber-100 min-h-screen text-amber-900">
      <Navbar />

      {/* Header Section */}
      <section className="text-center py-20 bg-amber-100">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-bold"
        >
          Our Facilities
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-4 text-lg max-w-2xl mx-auto text-amber-800"
        >
          Experience world-class facilities designed to bring comfort, adventure,
          and peace of mind to your stay at Rimba Resort.
        </motion.p>
      </section>

      {/* Facilities Grid */}
      <section className="p-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {facilities.map((facility, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.03 }}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl overflow-hidden"
          >
            <div className="relative w-full h-56">
              <Image
                src={facility.img}
                alt={facility.name}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="p-5">
              <h2 className="text-xl font-semibold mb-2">{facility.name}</h2>
              <p className="text-gray-700 text-sm">{facility.desc}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center py-16 bg-amber-200"
      >
        <h2 className="text-3xl font-bold mb-4">Ready to Experience It?</h2>
        <p className="text-lg mb-6 text-amber-800">
          Book your stay and enjoy our world-class facilities today!
        </p>
        <a
          href="/rooms"
          className="bg-amber-500 text-white px-6 py-3 rounded-full shadow-lg hover:bg-amber-600 transition"
        >
          Book Now
        </a>
      </motion.div>
    </main>
  );
}
