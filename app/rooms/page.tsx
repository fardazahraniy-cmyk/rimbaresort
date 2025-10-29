"use client";

import Navbar from "../components/navbar";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import Link from "next/link";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function RoomsPage() {
  const rooms = [
    {
      name: "Deluxe Room",
      type: "Double Bed",
      price: 500000,
      images: ["/images/deluxe1.jpg", "/images/deluxe2.jpg"],
      popular: true,
    },
    {
      name: "Suite Room",
      type: "King Bed",
      price: 1000000,
      images: ["/images/suite1.jpg", "/images/suite2.jpg"],
      popular: false,
    },
    {
      name: "Standard Room",
      type: "Single Bed",
      price: 300000,
      images: ["/images/standard1.jpg", "/images/standard2.jpg"],
      popular: false,
    },
  ];

  return (
    <div className="bg-yellow-50 min-h-screen">
      <Navbar />

      <header className="text-center py-20 bg-yellow-100 text-amber-900">
        <h1 className="text-4xl md:text-5xl font-bold">Welcome to Rimba Resort</h1>
        <p className="mt-4 text-lg md:text-xl">Check out our amazing rooms</p>
      </header>

      <main className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {rooms.map((room, index) => (
          <div
            key={index}
            className="relative bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition-shadow flex flex-col"
          >
            {room.popular && (
              <span className="absolute top-2 right-2 bg-amber-400 text-white text-xs px-2 py-1 rounded z-20">
                Popular
              </span>
            )}

            <div className="relative z-10 h-56">
              <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{ clickable: true }}
                spaceBetween={10}
                slidesPerView={1}
                className="h-full"
              >
                {room.images.map((img, idx) => (
                  <SwiperSlide key={`${room.name}-${idx}`}>
                    {img ? (
                      <Image
                        src={img}
                        alt={`${room.name} ${idx + 1}`}
                        fill
                        className="rounded-lg object-cover"
                        priority={idx === 0}
                        unoptimized
                      />
                    ) : (
                      <div className="bg-gray-200 rounded-lg w-full h-full flex items-center justify-center">
                        No Image
                      </div>
                    )}
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="mt-4 flex flex-col flex-1 justify-between">
              <div>
                <h2 className="text-xl font-semibold mb-2">{room.name}</h2>
                <p className="text-gray-700 mb-1">Type: {room.type}</p>
                <p className="text-gray-700 mb-4">
                  Price: IDR {room.price.toLocaleString("id-ID")}/night
                </p>
              </div>

              <Link
                href={`/checkout?name=${encodeURIComponent(room.name)}&type=${encodeURIComponent(
                  room.type
                )}&price=${room.price}&img=${encodeURIComponent(room.images[0] || "")}`}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="mt-4 px-4 py-2 bg-amber-400 text-amber-900 font-semibold rounded-full shadow hover:bg-amber-500 transition text-center cursor-pointer"
                >
                  Book Now
                </motion.div>
              </Link>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
