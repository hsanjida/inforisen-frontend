"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Lock, Minus, Plus } from "lucide-react";
import { WHO_CAN_BENEFIT } from "@/data/inforisenData";
import { SectionTag } from "./SectionTag";

interface Props {
  onOpenAuth: (mode: "signin" | "signup") => void;
}

export function BenefitAndAffiliate({ onOpenAuth }: Props) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <>
      {/* Who Can Benefit from Our SMM Services? */}
      <section className="relative w-full overflow-hidden bg-black py-24">
        <img
          src="/figma/benefit-waves.svg"
          alt=""
          className="pointer-events-none absolute left-1/2 top-0 w-[2800px] max-w-none -translate-x-1/2 opacity-20"
        />

        <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Content */}
          <div className="flex flex-col items-start gap-8 lg:col-span-5">
            <div className="flex flex-col gap-4">
              <SectionTag label="Who can benefit" align="left" />
              <h2 className="font-mono text-[26px] font-medium leading-[1.3] text-[#f7f2f2] sm:text-[28px]">
                <span className="text-[#ff8a3d]">Who Can Benefit</span> From
                <br />
                Our SMM Services?
              </h2>
              <p className="max-w-[380px] text-[14px] font-medium leading-[1.6] text-[#d2d2d2]">
                From solo creators to large agencies, our panel serves anyone who needs faster,
                more reliable social media growth at a price that makes sense for their budget.
              </p>
            </div>

            <button
              onClick={() => onOpenAuth("signup")}
              className="btn-orange inline-flex h-[56px] items-center justify-center gap-2 rounded-xl px-7 text-[16px] font-semibold text-[#f7f2f2] cursor-pointer"
            >
              <span>Don&apos;t Wait</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Right Interactive Accordion */}
          <div className="flex flex-col lg:col-span-7">
            {WHO_CAN_BENEFIT.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.title}
                  className={`transition-all duration-300 ${isOpen
                    ? "rounded-2xl border border-[#8c8c8c]/60 px-6 py-6 sm:px-8"
                    : "border-b border-[#8f542e]/60 px-6 py-5 sm:px-8"
                    }`}
                  style={
                    isOpen
                      ? { background: "linear-gradient(180deg, #ff8a3d 0%, #c63508 100%)" }
                      : undefined
                  }
                >
                  <button
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[18px] font-semibold text-[#f7f2f2] sm:text-[20px]">
                      {item.title}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${isOpen ? "bg-[#f7f2f2] text-[#ff8a3d]" : "bg-[#ff8a3d] text-[#f7f2f2]"
                        }`}
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 text-[14px] font-medium leading-[1.6] text-[#f7f2f2]/95">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Affiliate & Child Panel Section */}
      <section className="relative w-full overflow-hidden bg-black py-24">
        {/* Diagonal warm light beams from top-right */}
        <div className="pointer-events-none absolute -top-32 right-0 flex h-[140%] w-full -rotate-[22deg] justify-end gap-10 opacity-40">
          {[140, 48, 120, 240, 150, 72, 90].map((w, i) => (
            <div
              key={i}
              style={{
                width: `${w}px`,
                background:
                  "linear-gradient(180deg, rgba(255,138,61,0.24) 0%, rgba(255,138,61,0.05) 55%, rgba(255,138,61,0) 100%)",
              }}
              className="h-full blur-[2px]"
            />
          ))}
        </div>

        {/* Subtle center grid */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
            maskImage: "radial-gradient(circle, black 25%, transparent 72%)",
            WebkitMaskImage: "radial-gradient(circle, black 25%, transparent 72%)",
          }}
        />

        <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="flex max-w-[534px] flex-col items-start gap-8"
          >
            <div className="flex flex-col gap-4">
              <SectionTag label="Affiliate & Child Panel" align="left" />
              <h2 className="font-mono text-[26px] font-medium leading-[1.3] text-[#f7f2f2] sm:text-[28px]">
                Want to Earn Money with{" "}
                <span className="text-[#ff8a3d]">Affiliate &amp; Child Panel</span> in Bangladesh?
              </h2>
              <div className="flex flex-col gap-2 text-[14px] font-medium leading-[1.6] text-[#d2d2d2]">
                <p>
                  If you&apos;re interested in partnering with us and starting to earn through our
                  Affiliate or Child Panel program, this is the perfect opportunity for you. We
                  provide high profit margins, a private child panel setup, and a super easy earning
                  system — even if you have no technical skills.
                </p>
                <p className="text-[#f7f2f2]">
                  Contact Us Now &amp; Start Earning Instantly (Limited Offer).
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

          {/* Right 3D Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65 }}
            className="relative mx-auto flex h-[380px] w-full max-w-[540px] items-end justify-center sm:h-[460px]"
          >
            <div
              className="relative flex h-[300px] w-[300px] items-end justify-center overflow-hidden rounded-[40px] sm:h-[390px] sm:w-[390px]"
              style={{
                background: "linear-gradient(135deg, #d87f16 0%, #ff6b00 50%, #82330c 100%)",
              }}
            >
              <img
                src="/figma/758cb86844ea4f1ac0c31c22556213375f79d71b.png"
                alt="Affiliate Program"
                className="relative z-10 h-[360px] w-auto object-contain sm:h-[430px]"
              />
            </div>

            {/* Head pop-out above the rounded square */}
            <img
              src="/figma/758cb86844ea4f1ac0c31c22556213375f79d71b.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[65px] left-1/2 z-10 h-[360px] w-auto -translate-x-1/2 object-contain sm:bottom-0 sm:h-[430px]"
              style={{ clipPath: "inset(0 0 68% 0)" }}
            />

            <motion.img
              src="/figma/d4b3a73af300f08b2548fcbf5cde149bc436d2fe.png"
              alt="Child Panel Interface"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -bottom-4 left-4 z-20 h-32 w-32 object-contain sm:left-8 sm:h-44 sm:w-44 drop-shadow-2xl"
            />
            <motion.img
              src="/figma/b03c068c52c84bd4ce71393473acd208036a88cb.png"
              alt="Affiliate Network"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute right-2 top-4 z-20 h-28 w-28 object-contain sm:right-6 sm:top-6 sm:h-40 sm:w-40 drop-shadow-2xl"
            />
          </motion.div>
        </div>
      </section>
    </>
  );
}
