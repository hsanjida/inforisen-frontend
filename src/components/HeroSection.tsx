"use client";

import React from "react";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";

interface HeroSectionProps {
  onOpenAuth: (mode: "signin" | "signup") => void;
}

const HERO_SOCIALS = [
  { name: "Facebook", src: "/figma/af2a24d874376aea4512c9f19ff08d426696b244.png" },
  { name: "Instagram", src: "/figma/36efb20a23d7339668b6601992a80fb720ae409f.png" },
  { name: "LinkedIn", src: "/figma/05824d1de0d45f7e5fab310cd3783183ca70e63f.png" },
  { name: "Spotify", src: "/figma/19d1d0d9070371792a9b696df0a13ae47be4a2c2.png" },
  { name: "Telegram", src: "/figma/7669fe372147a8c006582ab50a2645213f224ad1.png" },
  { name: "TikTok", src: "/figma/e181f35e79fffed38835dabdd32fc6f658ab465c.png" },
];

export function HeroSection({ onOpenAuth }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-[960px] w-full overflow-hidden bg-[#0c0a0b] pt-[88px]"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-[90px] h-[900px] w-[1320px] -translate-x-1/2 rounded-full opacity-45 blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,138,61,0.55) 0%, rgba(254,101,17,0.22) 45%, transparent 72%)",
          }}
        />

        <div
          className="absolute left-1/2 top-[115px] h-[1360px] w-[1360px] -translate-x-1/2 rounded-full border border-[#ff8a3d]/65"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(255,138,61,0.34) 0%, rgba(35,31,32,0.75) 28%, rgba(12,10,11,0.92) 65%)",
            boxShadow:
              "0 -18px 80px rgba(255, 138, 61, 0.4), inset 0 24px 80px rgba(255, 138, 61, 0.28)",
          }}
        />

        <img
          src="/figma/hero-globe.svg"
          alt=""
          className="absolute left-1/2 top-[185px] w-[1180px] max-w-none -translate-x-1/2 opacity-50 mix-blend-screen sm:w-[1260px]"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-[1400px] justify-between px-4 opacity-55">
          {Array.from({ length: 9 }).map((_, idx) => (
            <div
              key={idx}
              className="h-full w-[52px] md:w-[84px]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(102,102,102,0.14) 55%, rgba(0,0,0,0) 100%)",
              }}
            />
          ))}
        </div>

        <div
          className="absolute inset-x-0 bottom-0 z-20 h-[320px]"
          style={{
            background: "linear-gradient(180deg, rgba(12,10,11,0) 0%, #0a0909 100%)",
          }}
        />
      </div>

      {/* Main Hero Container */}
      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-12 px-4 py-12 sm:px-6 lg:flex-row lg:gap-6 lg:px-8 lg:py-16">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="flex max-w-[654px] flex-col gap-10 lg:gap-12"
        >
          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-start gap-2">
              <span className="inline-flex items-center rounded-lg border border-[#8f542e] bg-[#231f20] px-4 py-1.5 text-[12px] font-semibold text-[#ff8a3d]">
                World&apos;s #1 SMM PANEL
              </span>
              <h1 className="font-[family-name:var(--font-poetsen)] text-[34px] leading-[1.2] text-[#f7f2f2] sm:text-[42px] lg:text-[48px]">
                World&apos;s Best and
                <br />
                <span className="text-[#ff8a3d]">Cheapest SMM Panel</span>
                <br />
                Services Provider
              </h1>
            </div>

            <div className="flex flex-col gap-2 text-[15px] font-medium leading-[1.6] text-[#d2d2d2] sm:text-[16px]">
              <p>
                4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at $0.01/1K.
                Orders begin in 1 minute.
              </p>
              <p className="text-[#f7f2f2]">
                <span className="text-[#ff8a3d] font-semibold">Special Offer:</span> Deposit $100
                and get a <span className="text-[#ff8a3d] font-semibold">5% Bonus</span> instantly.
              </p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onOpenAuth("signin")}
              className="btn-orange flex h-[56px] w-[206px] items-center justify-center gap-2 rounded-xl text-[16px] font-semibold text-[#f7f2f2] cursor-pointer"
            >
              <Lock className="h-4 w-4" />
              <span>Sign In</span>
            </button>

            <button
              onClick={() => onOpenAuth("signup")}
              className="btn-outline-gold flex h-[56px] w-[200px] items-center justify-center gap-2 rounded-xl text-[16px] font-semibold text-[#f7f2f2] cursor-pointer"
            >
              <span>Create An Account</span>
            </button>
          </div>
        </motion.div>

        {/* Right Hero Visual Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
          className="relative flex w-full max-w-[730px] flex-col items-center justify-center"
        >
          <div className="relative h-[460px] w-full max-w-[660px] sm:h-[580px] lg:h-[660px]">
            {/* Orange Circle Backdrop */}
            <div
              className="absolute left-1/2 top-[24%] h-[330px] w-[330px] -translate-x-1/2 rounded-full sm:h-[440px] sm:w-[440px] lg:h-[511px] lg:w-[511px]"
              style={{
                background: "linear-gradient(180deg, #ef4b07 0%, #c63508 100%)",
                boxShadow: "0 0 90px rgba(239, 75, 7, 0.45)",
              }}
            />

            {/* Vectary Texture overlay */}
            <img
              src="/figma/361b44d477baf1612c37d60e664df039edc61602.png"
              alt="Decorative 3D texture"
              className="pointer-events-none absolute left-1/2 top-[24%] h-[330px] w-[330px] -translate-x-1/2 rounded-full object-cover opacity-50 mix-blend-screen sm:h-[440px] sm:w-[440px] lg:h-[517px] lg:w-[517px]"
            />

            {/* Character */}
            <motion.img
              src="/figma/758cb86844ea4f1ac0c31c22556213375f79d71b.png"
              alt="Inforisen Growth Specialist"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 mx-auto h-[390px] w-auto object-contain sm:h-[500px] lg:h-[580px]"
            />

            {/* Floating Left Board */}
            <motion.img
              src="/figma/49488e6cadd35842ce4b196fe20fc37505f2f949.png"
              alt="Analytics Board"
              animate={{ y: [0, 8, 0], rotate: [-1, 1, -1] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute bottom-[12%] left-0 z-20 w-[160px] sm:w-[220px] lg:w-[270px] drop-shadow-2xl"
            />

            {/* Floating Right 3D Bar Graph */}
            <motion.img
              src="/figma/7fcac1fa601f13a4b5dde6eae059b089894bb0d5.png"
              alt="3D Growth Graph"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="pointer-events-none absolute bottom-[6%] right-0 z-20 w-[180px] sm:w-[260px] lg:w-[340px] drop-shadow-2xl"
            />

            {/* Floating Inforisen Pill */}
            <div className="absolute bottom-[56px] left-1/2 z-30 -translate-x-1/2">
              <div className="rounded-[20px] border border-[#ff8a3d] bg-[#1a1514]/90 px-8 py-3 backdrop-blur-md shadow-[0_12px_32px_rgba(255,138,61,0.3)]">
                <span className="font-[family-name:var(--font-inter)] text-xl font-bold text-[#f7f2f2] sm:text-2xl">
                  Inforisen
                </span>
              </div>
            </div>
          </div>

          {/* Bottom 6-Icon Social Glass Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="relative z-30 -mt-6 flex flex-wrap items-center justify-center gap-2 rounded-[20px] border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-xl shadow-2xl sm:gap-3 sm:px-8 sm:py-5"
          >
            {HERO_SOCIALS.map((social) => (
              <motion.a
                key={social.name}
                href="#services"
                whileHover={{ scale: 1.14, y: -4 }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
                title={social.name}
                className="flex h-12 w-12 items-center justify-center rounded-xl sm:h-16 sm:w-16 lg:h-20 lg:w-20"
              >
                <img
                  src={social.src}
                  alt={social.name}
                  className="h-full w-full object-contain drop-shadow-lg"
                />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
