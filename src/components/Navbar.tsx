"use client";

import React, { useState, useEffect } from "react";
import { Lock, Menu, X, Sun, Moon } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

interface NavbarProps {
  onOpenAuth: (mode: "signin" | "signup") => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Service", href: "#services" },
  { label: "API", href: "#features" },
  { label: "About Us", href: "#story" },
  { label: "Contact Us", href: "#faq" },
  { label: "Blog", href: "#blogs" },
];

export function Navbar({ onOpenAuth }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    const root = document.documentElement;
    if (next) {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#120f0f]/85 backdrop-blur-xl border-b border-white/10 shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[88px] max-w-[1400px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#home"
          className="font-[family-name:var(--font-inter)] text-[24px] font-extrabold tracking-tight text-white hover:text-[#ff8a3d] transition-colors"
        >
          Inforisen
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[14px] font-normal text-[#f7f2f2]/90 hover:text-[#ff8a3d] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-5">
          <button
            onClick={() => onOpenAuth("signup")}
            className="hidden sm:inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#f7f2f2] hover:text-[#ff8a3d] transition-colors cursor-pointer"
          >
            <Lock className="h-4 w-4" />
            <span>Sign Up</span>
          </button>

          {/* Theme Toggle Pill matching Figma (62x32) */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="relative flex h-8 w-[62px] items-center rounded-full border border-[#8f542e]/60 bg-[#231f20] p-0.5 transition-colors cursor-pointer"
          >
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 500, damping: 32 }}
              className={`flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#ff8a3d] to-[#fe6511] text-white shadow-md ${
                isDark ? "ml-auto" : "mr-auto"
              }`}
            >
              {isDark ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </motion.div>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="md:hidden rounded-lg border border-white/15 bg-[#231f20]/80 p-2 text-[#f7f2f2]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-white/10 bg-[#141111]/95 backdrop-blur-xl px-6 pb-6 pt-2"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg py-2 text-sm font-medium text-[#f7f2f2] hover:text-[#ff8a3d]"
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth("signup");
                }}
                className="btn-orange mt-2 flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-[#f7f2f2]"
              >
                <Lock className="h-4 w-4" />
                Sign Up
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
