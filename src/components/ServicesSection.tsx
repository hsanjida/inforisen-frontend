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
      className="relative w-full overflow-hidden bg-black py-20"
    >
      {/* Top Divider */}
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="section-divider mb-20 w-full" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-center gap-[60px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex max-w-[885px] flex-col items-center gap-4 text-center">
          <SectionTag label="SMM Panel Services" />
          <h2 className="font-mono text-[24px] font-medium leading-[1.35] text-[#f7f2f2] sm:text-[28px]">
            Our Affordable <span className="text-[#ff8a3d]">SMM Panel Services</span> for Your
            Brand Success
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
                    className={`relative flex h-[56px] items-center justify-center gap-2 overflow-hidden rounded-xl px-4 text-[15px] font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "btn-orange text-[#f7f2f2]"
                        : "card-gold-border text-[#f7f2f2] hover:border-[#ff8a3d]"
                    }`}
                  >
                    {!isActive && (
                      <img
                        src="/figma/226049655f3871f3dac264b316138eae1882ff2f.png"
                        alt=""
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
                      />
                    )}
                    <img
                      src={platform.icon}
                      alt={platform.name}
                      className="relative z-10 h-6 w-6 object-contain"
                    />
                    <span className="relative z-10 truncate">{platform.name}</span>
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
                    className={`relative flex h-[56px] items-center justify-center gap-2 overflow-hidden rounded-xl px-3 text-[15px] font-semibold transition-all cursor-pointer ${
                      isActive
                        ? "btn-orange text-[#f7f2f2]"
                        : "card-gold-border text-[#f7f2f2] hover:border-[#ff8a3d]"
                    }`}
                  >
                    {!isActive && (
                      <img
                        src="/figma/226049655f3871f3dac264b316138eae1882ff2f.png"
                        alt=""
                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
                      />
                    )}
                    <img
                      src={platform.icon}
                      alt={platform.name}
                      className="relative z-10 h-6 w-6 object-contain"
                    />
                    <span className="relative z-10 truncate">{platform.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Showcase Container */}
          <div className="card-gold-border relative overflow-hidden rounded-[20px] p-6 sm:p-10 lg:min-h-[499px] lg:px-12 lg:py-4">
            <img
              src="/figma/226049655f3871f3dac264b316138eae1882ff2f.png"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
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
                <div className="relative mx-auto flex h-[360px] w-full max-w-[540px] items-end justify-center sm:h-[440px]">
                  {/* Orange Rounded Backdrop behind character */}
                  <div
                    className="pointer-events-none absolute bottom-0 left-1/2 h-[220px] w-[260px] -translate-x-1/2 rounded-t-[28px] sm:h-[260px] sm:w-[320px]"
                    style={{
                      background: "linear-gradient(180deg, #ff7a1a 0%, #e04d00 100%)",
                    }}
                  />

                  <motion.img
                    src="/figma/b9d7e014a4db54222ca1b74ca90a43ab264f3480.png"
                    alt="SMM Character"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    className="relative z-10 h-[320px] w-auto object-contain sm:h-[420px]"
                  />

                  {/* Top-Left 3D Heart */}
                  <motion.img
                    src="/figma/94db19f0575738aa60453dc9090d2223aeafa955.png"
                    alt="Engagement Heart"
                    animate={{ y: [0, -8, 0], rotate: [-4, 2, -4] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute left-4 top-10 z-20 h-24 w-24 object-contain sm:left-8 sm:top-12 sm:h-32 sm:w-32 drop-shadow-2xl"
                  />

                  {/* Bottom-Left 3D Target */}
                  <motion.img
                    src="/figma/66261928277afd2708da26107cd62cf733d3cd98.png"
                    alt="Target"
                    animate={{ scale: [1, 1.04, 1] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute bottom-0 left-0 z-20 h-32 w-32 object-contain sm:left-2 sm:h-44 sm:w-44 drop-shadow-2xl"
                  />

                  {/* Top-Right 3D Platform Sphere */}
                  <motion.img
                    src="/figma/0ced8efa9ebd1c00520fe56b56dad3bb589e1de8.png"
                    alt="Social Platform 3D Icon"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute right-2 top-8 z-20 h-28 w-28 object-contain sm:right-4 sm:top-10 sm:h-40 sm:w-40 drop-shadow-2xl"
                  />

                  {/* Bottom-Right 3D Rocket */}
                  <motion.img
                    src="/figma/0d596eb50959af92dae45faa69b7c09902a21f38.png"
                    alt="Rocket"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute bottom-0 right-4 z-20 h-28 w-28 object-contain sm:right-6 sm:h-36 sm:w-36 drop-shadow-2xl"
                  />
                </div>

                {/* Right Text & CTA */}
                <div className="flex flex-col items-start gap-8 pb-6 lg:pb-0">
                  <div className="flex flex-col gap-3">
                    <h3 className="text-[22px] font-semibold text-[#ff8a3d] sm:text-[24px]">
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
