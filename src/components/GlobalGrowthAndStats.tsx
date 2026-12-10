"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Users, Headphones, UserPlus, ClipboardList, PackageCheck, Ticket } from "lucide-react";
import { STATS, type StatItem } from "@/data/inforisenData";

function StatIcon({ type }: { type: StatItem["icon"] }) {
  const cls = "h-11 w-11 text-[#ff8a3d]";
  switch (type) {
    case "activeUsers":
      return <Users className={cls} strokeWidth={1.6} />;
    case "services":
      return <Headphones className={cls} strokeWidth={1.6} />;
    case "users":
      return <UserPlus className={cls} strokeWidth={1.6} />;
    case "orders":
      return <ClipboardList className={cls} strokeWidth={1.6} />;
    case "completed":
      return <PackageCheck className={cls} strokeWidth={1.6} />;
    case "tickets":
      return <Ticket className={cls} strokeWidth={1.6} />;
  }
}

function AnimatedStatValue({ target, formatted }: { target: number; formatted: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (progress >= 1) {
        setDisplay(formatted);
        return;
      }
      const val = Math.floor(target * eased);
      setDisplay(val.toLocaleString("en-US"));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, formatted]);

  return <span ref={ref}>{display}</span>;
}

const DECOR_STARS = [
  { size: 14, left: "54%", top: "6%" },
  { size: 21, left: "6%", top: "86%" },
  { size: 56, left: "26%", top: "78%" },
  { size: 28, left: "40%", top: "48%" },
  { size: 16, left: "14%", top: "22%" },
  { size: 28, left: "62%", top: "72%" },
  { size: 14, left: "78%", top: "44%" },
  { size: 14, left: "96%", top: "24%" },
];

export function GlobalGrowthAndStats() {
  return (
    <>
      {/* #1 Global Growth Platform™ */}
      <section className="relative w-full overflow-hidden bg-black py-20">
        {/* Decorative 4-point orange stars */}
        <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1667px] opacity-60">
          {DECOR_STARS.map((s, idx) => (
            <motion.svg
              key={idx}
              width={s.size}
              height={s.size}
              viewBox="0 0 24 24"
              fill="none"
              style={{ left: s.left, top: s.top }}
              animate={{ opacity: [0.35, 0.9, 0.35], rotate: [0, 8, 0] }}
              transition={{ duration: 4 + idx * 0.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute text-[#ff8a3d]"
            >
              <path
                d="M12 0C12.6 7.5 16.5 11.4 24 12C16.5 12.6 12.6 16.5 12 24C11.4 16.5 7.5 12.6 0 12C7.5 11.4 11.4 7.5 12 0Z"
                fill="currentColor"
              />
            </motion.svg>
          ))}
        </div>

        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="flex max-w-[585px] flex-col gap-4"
          >
            <span className="inline-flex w-fit items-center rounded-lg border border-[#8f542e] bg-[#231f20] px-4 py-1.5 text-[12px] font-semibold text-[#ff8a3d]">
              Global Leader in SMM
            </span>
            <div className="flex flex-col gap-2">
              <h2 className="font-[family-name:var(--font-inter)] text-[28px] font-medium leading-[1.3] text-[#ff8a3d] sm:text-[36px]">
                #1 Global Growth Platform™
              </h2>
              <p className="font-[family-name:var(--font-inter)] text-[24px] font-medium leading-[1.35] text-[#f7f2f2] sm:text-[32px]">
                Join us today, and let&apos;s take your social media expertise to the next level!
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="flex max-w-[584px] flex-col items-start gap-6"
          >
            <p className="text-[15px] font-medium leading-[1.6] text-[#d2d2d2] sm:text-[16px]">
              We started as a wholesale SMM panel built for resellers. We grew into a platform
              trusted by creators, agencies, and brands across 20+ countries, with one dashboard,
              fast delivery, and pricing that actually leaves room for profit.
            </p>
            <a
              href="#services"
              className="btn-orange inline-flex h-[56px] items-center justify-center gap-2 rounded-xl px-7 text-[16px] font-semibold text-[#f7f2f2]"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Counter Section */}
      <section className="relative w-full overflow-hidden bg-black pb-24 pt-10">
        <div
          className="pointer-events-none absolute -left-48 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rotate-45 opacity-40 blur-[110px]"
          style={{
            background: "radial-gradient(circle, #ff8a3d 0%, rgba(254,101,17,0.4) 45%, transparent 75%)",
          }}
        />
        <div
          className="pointer-events-none absolute -right-48 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rotate-45 opacity-40 blur-[110px]"
          style={{
            background: "radial-gradient(circle, #ff8a3d 0%, rgba(254,101,17,0.4) 45%, transparent 75%)",
          }}
        />

        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-center gap-[60px] px-4 sm:px-6 lg:px-8">
          <div className="flex w-full flex-col gap-[31px]">
            {/* Top Row: 4 Cards */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[31px]">
              {STATS.slice(0, 4).map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group relative flex h-[186px] flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border border-[#8f542e]/40 p-6 text-center transition-all hover:border-[#ff8a3d]"
                  style={{
                    background:
                      idx % 2 === 0
                        ? "linear-gradient(135deg, #231f20 0%, #1c1717 58%, rgba(255, 119, 0, 0.5) 100%)"
                        : "linear-gradient(225deg, #231f20 0%, #1c1717 58%, rgba(255, 119, 0, 0.5) 100%)",
                  }}
                >
                  <StatIcon type={stat.icon} />
                  <div className="flex flex-col gap-1">
                    <span className="text-[14px] font-medium text-[#d2d2d2]">{stat.label}</span>
                    <span className="text-[28px] font-semibold leading-9 text-[#ff8a3d]">
                      <AnimatedStatValue target={stat.numericValue} formatted={stat.value} />
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom Row: 2 Centered Cards */}
            <div className="mx-auto grid w-full max-w-[685px] grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-[31px]">
              {STATS.slice(4, 6).map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="group relative flex h-[186px] flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border border-[#8f542e]/40 p-6 text-center transition-all hover:border-[#ff8a3d]"
                  style={{
                    background:
                      idx % 2 === 0
                        ? "linear-gradient(135deg, #231f20 0%, #1c1717 58%, rgba(255, 119, 0, 0.5) 100%)"
                        : "linear-gradient(225deg, #231f20 0%, #1c1717 58%, rgba(255, 119, 0, 0.5) 100%)",
                  }}
                >
                  <StatIcon type={stat.icon} />
                  <div className="flex flex-col gap-1">
                    <span className="text-[14px] font-medium text-[#d2d2d2]">{stat.label}</span>
                    <span className="text-[28px] font-semibold leading-9 text-[#ff8a3d]">
                      <AnimatedStatValue target={stat.numericValue} formatted={stat.value} />
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <a
            href="#services"
            className="btn-orange inline-flex h-[56px] w-[280px] items-center justify-center gap-2 rounded-xl text-[16px] font-semibold text-[#f7f2f2]"
          >
            <span>Starting Prices</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  );
}
