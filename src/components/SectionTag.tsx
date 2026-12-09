"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionTagProps {
  label: string;
  align?: "center" | "left";
}

function Sparkle({ size, delay = 0 }: { size: number; delay?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      animate={{ opacity: [0.55, 1, 0.55], scale: [0.92, 1.06, 0.92] }}
      transition={{ duration: 3, repeat: Infinity, delay, ease: "easeInOut" }}
      className="text-[#d2d2d2] dark:text-[#d2d2d2]"
    >
      <path
        d="M12 0C12.5 7.5 16.5 11.5 24 12C16.5 12.5 12.5 16.5 12 24C11.5 16.5 7.5 12.5 0 12C7.5 11.5 11.5 7.5 12 0Z"
        fill="currentColor"
      />
    </motion.svg>
  );
}

export function SectionTag({ label, align = "center" }: SectionTagProps) {
  return (
    <div
      className={`flex flex-col gap-2 ${
        align === "center" ? "items-center text-center" : "items-start text-left"
      }`}
    >
      <div className="flex items-center gap-[2px] h-[30px]">
        <Sparkle size={10} delay={0} />
        <Sparkle size={20} delay={0.3} />
        <Sparkle size={30} delay={0.6} />
        <Sparkle size={20} delay={0.9} />
        <Sparkle size={10} delay={1.2} />
      </div>
      <div className="inline-flex items-center justify-center rounded-lg border border-[#8f542e] bg-[#231f20] px-4 py-1.5 text-[12px] font-semibold leading-4 text-[#ff8a3d] shadow-[0_0_20px_rgba(255,138,61,0.12)]">
        {label}
      </div>
    </div>
  );
}
