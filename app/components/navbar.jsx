"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react"; // ✅ ikon menu responsif

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Efek scroll: ubah transparansi dan shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", href: "/" },
    { name: "Rooms", href: "/rooms" },
    { name: "Facilities", href: "/facilities" },
    { name: "Gallery", href: "/gallery" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* === LOGO === */}
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`text-2xl font-bold cursor-pointer ${
            isScrolled ? "text-amber-800" : "text-white"
          }`}
        >
          Rimba Resort
        </motion.h1>

        {/* === NAV LINKS (Desktop) === */}
        <ul className="hidden md:flex space-x-8">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.name} className="relative group">
                <Link
                  href={link.href}
                  className={`transition-colors duration-300 ${
                    isScrolled
                      ? "text-amber-900 hover:text-amber-600"
                      : "text-white hover:text-amber-300"
                  }`}
                >
                  {link.name}
                </Link>

                {/* Animated underline */}
                {isActive && (
                  <motion.div
                    layoutId="underline"
                    className={`absolute left-0 bottom-[-4px] h-[2px] rounded-full ${
                      isScrolled ? "bg-amber-600" : "bg-white"
                    }`}
                    style={{ width: "100%" }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* === MOBILE MENU BUTTON === */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <X
              className={`w-6 h-6 ${
                isScrolled ? "text-amber-800" : "text-white"
              }`}
            />
          ) : (
            <Menu
              className={`w-6 h-6 ${
                isScrolled ? "text-amber-800" : "text-white"
              }`}
            />
          )}
        </button>
      </div>

      {/* === MOBILE MENU === */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.3 }}
            className={`md:hidden overflow-hidden ${
              isScrolled ? "bg-white/95" : "bg-amber-900/95"
            }`}
          >
            <ul className="flex flex-col items-center py-4 space-y-4">
              {links.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`text-lg transition-colors duration-300 ${
                        isScrolled
                          ? isActive
                            ? "text-amber-700 font-semibold"
                            : "text-amber-900 hover:text-amber-600"
                          : isActive
                          ? "text-amber-300 font-semibold"
                          : "text-white hover:text-amber-300"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
