"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { KEY_POWER_CARDS } from "@/data/inforisenData";
import { SectionTag } from "./SectionTag";

interface Props {
  onOpenAuth: (mode: "signin" | "signup") => void;
}

export function KeyPowerGrid({ onOpenAuth }: Props) {
  return (
    <section className="relative w-full overflow-hidden bg-black py-20">
      {/* Background horizontal orange aura */}
      <div
        className="pointer-events-none absolute left-1/2 top-[34%] h-[380px] w-[1300px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
        style={{ background: "radial-gradient(ellipse, #ffb271 0%, #ff8a3d 45%, transparent 80%)" }}
      />

      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-center gap-[60px] px-4 sm:px-6 lg:px-8">
        <div className="flex max-w-[885px] flex-col items-center gap-4 text-center">
          <SectionTag label="The key Power" />
          <h2 className="font-mono text-[24px] font-medium leading-[1.35] text-[#f7f2f2] sm:text-[28px]">
            Advantages of Using Our Top SMM Panels Services
          </h2>
          <p className="max-w-[800px] text-[14px] font-medium leading-[1.6] text-[#d2d2d2]">
            Every order you place on our premium SMM panel comes backed by quality delivery,
            competitive pricing, and support that keeps your campaigns running without
            interruption.
          </p>
        </div>

        {/* 3x3 Bento Grid */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
          {KEY_POWER_CARDS.map((card, idx) => {
            const isOrangeTop = card.variant === "orange-to-dark";
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
                whileHover={{ y: -4 }}
                className="flex min-h-[370px] flex-col gap-7 rounded-[20px] border border-[#8f542e]/60 p-8 transition-all hover:border-[#ff8a3d]"
                style={{
                  background: isOrangeTop
                    ? "linear-gradient(180deg, rgba(255,138,61,0.32) 0%, #0a0909 92%)"
                    : "linear-gradient(180deg, #0a0909 8%, rgba(255,138,61,0.28) 100%)",
                }}
              >
                <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-[#ff8a3d]/50 bg-[#1a1514]/90 p-3 shadow-inner">
                  <img src={card.icon} alt={card.title} className="h-14 w-14 object-contain" />
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-[20px] font-semibold leading-[1.35] text-[#f7f2f2]">
                    {card.title}
                  </h3>
                  <p className="text-[14px] font-medium leading-[1.6] text-[#d2d2d2]">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <button
          onClick={() => onOpenAuth("signup")}
          className="btn-orange inline-flex h-[56px] items-center justify-center gap-2 rounded-xl px-7 text-[16px] font-semibold text-[#f7f2f2] cursor-pointer"
        >
          <span>Buy Now</span>
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
