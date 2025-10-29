"use client";

import Navbar from "../components/navbar";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function RoomsPage() {
  const rooms = [
    {
      name: "Deluxe Room",
      type: "Double Bed",
      price: "IDR 500.000/night",
      images: ["/images/deluxe1.jpg", "/images/deluxe2.jpg"],
      popular: true,
    },
    {
      name: "Suite Room",
      type: "King Bed",
      price: "IDR 1.000.000/night",
      images: ["/images/suite1.jpg", "/images/suite2.jpg"],
      popular: false,
    },
    {
      name: "Standard Room",
      type: "Single Bed",
      price: "IDR 300.000/night",
      images: ["/images/standard1.jpg", "/images/standard2.jpg"],
      popular: false,
    },
  ];

  return (
    <div className="bg-yellow-50 min-h-screen">
      <Navbar />

      <header className="text-center py-20 bg-yellow-100 text-amber-900">
        <h1 className="text-4xl md:text-5xl font-bold">
          Welcome to Rimba Resort
        </h1>
        <p className="mt-4 text-lg md:text-xl">
          Check out our amazing rooms
        </p>
      </header>

      <main className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {rooms.map((room, index) => (
          <div
            key={index}
            className="relative bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition-shadow"
          >
            {room.popular && (
              <span className="absolute top-2 right-2 bg-amber-400 text-white text-xs px-2 py-1 rounded z-20">
                Popular
              </span>
            )}

            <div className="relative z-10">
              <Swiper
                modules={[Navigation, Pagination]}
                navigation={true}
                pagination={{ clickable: true }}
                spaceBetween={10}
                slidesPerView={1}
              >
                {room.images.map((img, idx) => (
                  <SwiperSlide key={`${room.name}-${idx}`}>
                    <Image
                      src={img}
                      alt={`${room.name} ${idx + 1}`}
                      width={400}
                      height={250}
                      className="rounded-lg object-cover relative z-10"
                      priority
                      unoptimized
                    />
                  </SwiperSlide>
                ))}
              </Swiper>

              <style jsx global>{`
                .swiper-button-next,
                .swiper-button-prev {
                  color: #b45309;
                  background: transparent !important;
                  width: 28px;
                  height: 28px;
                  z-index: 30;
                }

                .swiper-button-next::after,
                .swiper-button-prev::after {
                  font-size: 18px !important;
                  font-weight: bold;
                }

                .swiper-pagination-bullet {
                  background: #b45309;
                  opacity: 0.5;
                }
                .swiper-pagination-bullet-active {
                  opacity: 1;
                }
              `}</style>
            </div>

            <h2 className="text-xl font-semibold mt-4 mb-2">{room.name}</h2>
            <p className="text-gray-700 mb-1">Type: {room.type}</p>
            <p className="text-gray-700 mb-4">Price: {room.price}</p>
            <button className="bg-amber-400 text-white px-4 py-2 rounded hover:bg-amber-500 transition-colors">
              Book Now
            </button>
          </div>
        ))}
      </main>
    </div>
  );
}
