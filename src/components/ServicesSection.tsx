"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PLATFORMS } from "@/data/inforisenData";
import { SectionTag } from "./SectionTag";

interface ServicesSectionProps {
  onOpenAuth: (mode: "signin" | "signup") => void;
}

export function ServicesSection({ onOpenAuth }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState(PLATFORMS[0].id);
  const activePlatform = PLATFORMS.find((p) => p.id === activeId) ?? PLATFORMS[0];

  const topRow = PLATFORMS.slice(0, 6);
  const bottomRow = PLATFORMS.slice(6, 13);

  return (
    <section
      id="services"
      className="relative w-full overflow-hidden bg-[#0a0909] py-20"
    >
      {/* Background mesh/wave image */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <img
          src="/figma/0c611c702e90f7c6d217782ffde9726f1eee45ce.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0909] via-transparent to-[#0a0909]" />
      </div>

      {/* Top Divider */}
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="section-divider mb-20 w-full" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-center gap-[60px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex max-w-[885px] flex-col items-center gap-4 text-center">
          <SectionTag label="SMM Panel Services" />
          <h2 className="font-mono text-[24px] font-medium leading-[1.35] text-[#f7f2f2] sm:text-[28px]">
            Our Affordable SMM Panel Services for Your Brand Success
          </h2>
          <p className="max-w-[800px] text-[14px] font-medium leading-[1.6] text-[#d2d2d2]">
            Our social media marketing panel services cover every major platform at prices starting
            at $0.01. Resellers, creators, and businesses use our panel to grow their follower base,
            increase engagement, and drive conversions without overspending on social media
            marketing.
          </p>
        </div>

        {/* Platform Tabs + Showcase */}
        <div className="flex w-full flex-col gap-12">
          {/* 2-Row Tabs (6 top + 7 bottom on desktop, responsive wrap on smaller screens) */}
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
              {topRow.map((platform) => {
                const isActive = platform.id === activeId;
                return (
                  <button
                    key={platform.id}
                    onClick={() => setActiveId(platform.id)}
                    className={`flex h-[56px] items-center justify-center gap-2 rounded-xl px-4 text-[15px] font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "btn-orange text-[#f7f2f2]"
                        : "btn-outline-gold text-[#f7f2f2] hover:border-[#ff8a3d]"
                    }`}
                  >
                    <img src={platform.icon} alt={platform.name} className="h-6 w-6 object-contain" />
                    <span className="truncate">{platform.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 lg:gap-4">
              {bottomRow.map((platform) => {
                const isActive = platform.id === activeId;
                return (
                  <button
                    key={platform.id}
                    onClick={() => setActiveId(platform.id)}
                    className={`flex h-[56px] items-center justify-center gap-2 rounded-xl px-3 text-[15px] font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "btn-orange text-[#f7f2f2]"
                        : "btn-outline-gold text-[#f7f2f2] hover:border-[#ff8a3d]"
                    }`}
                  >
                    <img src={platform.icon} alt={platform.name} className="h-6 w-6 object-contain" />
                    <span className="truncate">{platform.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Showcase Container */}
          <div className="card-gold-border relative overflow-hidden rounded-[20px] p-6 sm:p-10 lg:min-h-[499px] lg:p-12">
            {/* Subtle glowing accent */}
            <div
              className="pointer-events-none absolute -left-24 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full opacity-25 blur-[110px]"
              style={{ background: activePlatform.accentColor }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activePlatform.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-2"
              >
                {/* Left 3D Illustration Composition */}
                <div className="relative mx-auto flex h-[320px] w-full max-w-[540px] items-center justify-center sm:h-[400px]">
                  <motion.img
                    src="/figma/b9d7e014a4db54222ca1b74ca90a43ab264f3480.png"
                    alt="SMM Character"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    className="relative z-10 h-[280px] w-auto object-contain sm:h-[370px]"
                  />
                  <motion.img
                    src="/figma/0d596eb50959af92dae45faa69b7c09902a21f38.png"
                    alt="Rocket"
                    animate={{ y: [0, -10, 0], x: [0, 4, 0] }}
                    transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute left-2 top-6 z-20 h-24 w-24 object-contain sm:h-32 sm:w-32"
                  />
                  <motion.img
                    src="/figma/66261928277afd2708da26107cd62cf733d3cd98.png"
                    alt="Target"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute right-2 top-8 z-0 h-28 w-28 object-contain opacity-90 sm:h-40 sm:w-40"
                  />
                  <motion.img
                    src="/figma/94db19f0575738aa60453dc9090d2223aeafa955.png"
                    alt="Engagement Heart"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute bottom-4 right-8 z-20 h-24 w-24 object-contain sm:h-28 sm:w-28"
                  />
                </div>

                {/* Right Text & CTA */}
                <div className="flex flex-col items-start gap-8">
                  <div className="flex flex-col gap-3">
                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#8f542e]/60 bg-[#231f20]/80 px-3 py-1 text-xs font-medium text-[#ff8a3d]">
                      <img src={activePlatform.icon} alt="" className="h-4 w-4 object-contain" />
                      <span>{activePlatform.name}</span>
                    </div>
                    <h3 className="text-[22px] font-semibold text-[#f7f2f2] sm:text-[26px]">
                      {activePlatform.title}
                    </h3>
                    <p className="text-[14px] font-medium leading-[1.65] text-[#d2d2d2] sm:text-[15px]">
                      {activePlatform.description}
                    </p>
                  </div>

                  <button
                    onClick={() => onOpenAuth("signup")}
                    className="btn-orange inline-flex h-[56px] items-center justify-center gap-2 rounded-xl px-7 text-[16px] font-semibold text-[#f7f2f2] cursor-pointer"
                  >
                    <span>{activePlatform.cta}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom CTA */}
        <button
          onClick={() => onOpenAuth("signup")}
          className="btn-orange inline-flex h-[56px] items-center justify-center gap-2 rounded-xl px-7 text-[16px] font-semibold text-[#f7f2f2] cursor-pointer"
        >
          <span>View More Services &amp; Prices</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>

        {/* Bottom Divider */}
        <div className="section-divider mt-4 w-full" />
      </div>
    </section>
  );
}
