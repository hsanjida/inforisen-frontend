"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Lock } from "lucide-react";
import { KEY_FEATURES } from "@/data/inforisenData";
import { SectionTag } from "./SectionTag";

interface Props {
  onOpenAuth: (mode: "signin" | "signup") => void;
}

export function KeyFeaturesAndStory({ onOpenAuth }: Props) {
  const [activeSlide, setActiveSlide] = useState(0);

  const rotatePrev = () => setActiveSlide((prev) => (prev - 1 + KEY_FEATURES.length) % KEY_FEATURES.length);
  const rotateNext = () => setActiveSlide((prev) => (prev + 1) % KEY_FEATURES.length);

  return (
    <>
      {/* Key Features of Our SMM Panel */}
      <section id="features" className="relative w-full overflow-hidden bg-black py-20">
        {/* Side Ambient Orange Glows */}
        <div className="pointer-events-none absolute -left-48 bottom-0 h-[480px] w-[480px] rounded-full bg-[#ff8a3d]/20 blur-[150px]" />
        <div className="pointer-events-none absolute -right-48 top-0 h-[480px] w-[480px] rounded-full bg-[#ff8a3d]/20 blur-[150px]" />

        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-center gap-[60px] px-4 sm:px-6 lg:px-8">
          <div className="flex max-w-[885px] flex-col items-center gap-4 text-center">
            <SectionTag label="Key Features" />
            <h2 className="font-mono text-[24px] font-medium leading-[1.35] text-[#f7f2f2] sm:text-[28px]">
              Key Features of <span className="text-[#ff8a3d]">Our SMM Panel</span>
            </h2>
            <p className="max-w-[575px] text-[14px] font-medium leading-[1.6] text-[#d2d2d2]">
              From API integration to drip-feed control, every feature in our SMM panel is built to
              give resellers, creators, and agencies full control over how their orders run.
            </p>
          </div>

          {/* 3 Feature Cards */}
          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3 lg:gap-[31px]">
            {KEY_FEATURES.map((feat, idx) => {
              const isHighlighted = idx === activeSlide;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  onClick={() => setActiveSlide(idx)}
                  className={`flex flex-col gap-8 rounded-[20px] border p-8 transition-all duration-300 cursor-pointer ${
                    isHighlighted
                      ? "border-[#ff8a3d] bg-[#231f20] shadow-[0_12px_40px_rgba(255,138,61,0.18)]"
                      : "border-[#8f542e]/60 bg-[#231f20]/80 hover:border-[#ff8a3d]/80"
                  }`}
                >
                  <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-[#8f542e] bg-[#231f20]">
                    <div
                      className="pointer-events-none absolute inset-0 opacity-20"
                      style={{ background: "radial-gradient(circle, #ffffff 0%, transparent 75%)" }}
                    />
                    <img src={feat.icon} alt={feat.title} className="relative z-10 h-16 w-16 object-contain" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <h3 className="text-[20px] font-semibold text-[#ff8a3d]">{feat.title}</h3>
                    <p className="text-[14px] font-medium leading-[1.6] text-[#d2d2d2]">
                      {feat.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive Slider Indicator */}
          <div className="flex items-center gap-6">
            <button
              onClick={rotatePrev}
              aria-label="Previous feature"
              className="text-[#f7f2f2] hover:text-[#ff8a3d] transition cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2">
              {KEY_FEATURES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Select feature ${idx + 1}`}
                  className={`h-1 rounded-full transition-all cursor-pointer ${
                    idx === activeSlide ? "w-[30px] bg-[#ff8a3d]" : "w-3 bg-[#8c8c8c]/50"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={rotateNext}
              aria-label="Next feature"
              className="text-[#ff8a3d] hover:text-[#f7f2f2] transition cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <section id="story" className="relative w-full overflow-hidden bg-black py-24">
        <div className="pointer-events-none absolute -top-32 right-0 flex h-[140%] w-full -rotate-[22deg] justify-end gap-10 opacity-45">
          {[140, 48, 120, 240, 150, 72, 90].map((w, i) => (
            <div
              key={i}
              style={{
                width: `${w}px`,
                background:
                  "linear-gradient(180deg, rgba(255,138,61,0.26) 0%, rgba(255,138,61,0.06) 55%, rgba(255,138,61,0) 100%)",
              }}
              className="h-full blur-[2px]"
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-14 px-4 sm:px-6 lg:flex-row lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="flex max-w-[520px] flex-col items-start gap-8"
          >
            <div className="flex flex-col gap-4">
              <SectionTag label="SMM Panel Services Provider" align="left" />
              <h2 className="font-mono text-[26px] font-medium leading-[1.3] text-[#f7f2f2] sm:text-[28px]">
                The Story Behind <span className="text-[#ff8a3d]">Inforisen</span>
              </h2>
              <div className="flex flex-col gap-3 text-[14px] font-medium leading-[1.6] text-[#d2d2d2]">
                <p>
                  Inforisen started in 2020 after our founder experienced overpriced panels,
                  frequent scams, slow delivery, and poor refunds firsthand. So we built what the
                  market was missing.
                </p>
                <p>
                  Today, a team of 10 runs the platform 24/7, delivering 2.4M+ orders across 20+
                  countries, including the USA, UK, India, Thailand, Philippines, and Nigeria. We
                  never ask for your password or bank details. Our Trade License is publicly listed,
                  and every transaction runs through verified payment gateways.
                </p>
                <p className="text-[#f7f2f2]">
                  We exist because resellers, creators, and businesses deserve a panel they can
                  actually trust.
                </p>
              </div>
            </div>

            <button
              onClick={() => onOpenAuth("signup")}
              className="btn-orange inline-flex h-[56px] items-center justify-center gap-2 rounded-xl px-7 text-[16px] font-semibold text-[#f7f2f2] cursor-pointer"
            >
              <Lock className="h-4 w-4" />
              <span>Sign Up for Free</span>
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="relative flex h-[360px] w-[360px] items-center justify-center sm:h-[500px] sm:w-[500px] lg:h-[560px] lg:w-[560px]"
          >
            <div
              className="pointer-events-none absolute inset-8 rounded-full opacity-25 blur-[70px]"
              style={{ background: "radial-gradient(circle, #ff8a3d 0%, transparent 70%)" }}
            />

            <div className="absolute inset-0 rounded-full border border-[#fe6511]/25" />
            <div className="absolute inset-[10%] rounded-full border border-[#fe6511]/35" />
            <div className="absolute inset-[20%] rounded-full border border-[#fe6511]/45" />
            <div className="absolute inset-[29%] rounded-full border border-[#fe6511]/55" />

            <svg
              viewBox="0 0 96 57"
              fill="none"
              className="pointer-events-none absolute right-2 top-8 h-10 w-16 text-[#ff8a3d] sm:right-4 sm:top-10 sm:h-14 sm:w-24"
            >
              <path
                d="M92 22C78 6 52 2 40 16C31 26 39 42 50 38C60 34 57 18 44 17C28 16 14 28 6 44M6 44L4 31M6 44L18 41"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <svg
              viewBox="0 0 87 59"
              fill="none"
              className="pointer-events-none absolute bottom-6 left-2 h-10 w-16 text-[#ff8a3d] sm:bottom-10 sm:left-4 sm:h-14 sm:w-22"
            >
              <path
                d="M6 12C14 34 38 46 53 34C63 26 57 11 46 15C36 19 41 36 55 39C68 42 78 36 83 28M83 28L72 26M83 28L81 39"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <motion.div
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 flex h-44 w-44 items-center justify-center rounded-full shadow-[0_0_80px_rgba(255,113,31,0.45)] sm:h-56 sm:w-56 lg:h-[260px] lg:w-[260px]"
              style={{
                background: "linear-gradient(180deg, #ff7e29 0%, #fe5c0e 100%)",
              }}
            >
              <svg
                viewBox="0 0 64 64"
                fill="none"
                className="h-24 w-24 -rotate-12 text-white sm:h-32 sm:w-32 lg:h-36 lg:w-36"
              >
                <path
                  d="M42.8 28.4C45.4 26.5 46.8 23.4 45.9 19.6C44.8 15.1 40.3 13.3 34.4 13.1V6H29.6V12.9C28.3 12.9 27 12.9 25.7 13V6H20.9V13.1C19.8 13.1 18.8 13.1 17.8 13.1H11.5V18.3H15.1C17.1 18.3 17.6 19.4 17.5 20.6V43.4C17.5 44.3 17.1 45.5 15.5 45.5H11.9L11 51.3H17.3C18.5 51.3 19.7 51.3 20.9 51.3V58.4H25.7V51.4C27 51.4 28.3 51.4 29.6 51.4V58.4H34.4V51.2C42.5 50.7 48.2 48.6 49 41.2C49.6 35.6 46.9 31.3 42.8 28.4ZM25.8 18.6C28.7 18.6 37.9 17.7 37.9 23.6C37.9 29.2 28.7 28.6 25.8 28.6V18.6ZM25.8 45.6V34C29.3 34 40.4 33 40.4 39.8C40.4 46.3 29.3 45.6 25.8 45.6Z"
                  fill="currentColor"
                />
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
