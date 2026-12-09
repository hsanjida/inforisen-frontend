"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { HOW_TO_STEPS } from "@/data/inforisenData";
import { SectionTag } from "./SectionTag";

interface Props {
  onOpenAuth: (mode: "signin" | "signup") => void;
}

function StepBars({ count }: { count: number }) {
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center gap-[2.5px] rounded bg-gradient-to-b from-[#ff8a3d] to-[#fe6511]/75 shadow-md">
      {Array.from({ length: Math.min(count, 4) }).map((_, i) => (
        <span key={i} className="h-3 w-[2px] rounded-full bg-white" />
      ))}
    </div>
  );
}

const ORBIT_PAYMENTS = [
  { name: "American Express", label: "AMEX", color: "#0077a6", pos: "left-[16%] top-[16%]" },
  { name: "Mastercard", label: "MC", color: "#ea001b", pos: "right-[16%] top-[16%]" },
  { name: "NexusPay", img: "/figma/22a5808a3ac41488cab7b6707c93c71d4afd3a9f.png", pos: "left-1/2 -translate-x-1/2 top-[34%]" },
  { name: "bKash", label: "bKash", color: "#e2136e", pos: "left-[28%] top-[54%]" },
  { name: "Nagad", label: "Nagad", color: "#ed1c24", pos: "right-[28%] top-[54%]" },
  { name: "Visa", label: "VISA", color: "#1d5b99", pos: "left-[8%] bottom-[12%]" },
  { name: "UnionPay", label: "UnionPay", color: "#004a87", pos: "left-1/2 -translate-x-1/2 bottom-[6%]" },
  { name: "Upay", img: "/figma/238d4244d7ae205f7737f0f05d74e3a07e530fa9.png", pos: "right-[8%] bottom-[12%]" },
];

export function HowToUseAndPayments({ onOpenAuth }: Props) {
  return (
    <>
      {/* How to Use Our SMM Panel */}
      <section className="relative w-full overflow-hidden bg-[#0a0909] py-20">
        {/* Subtle dot-grid / world-map radial glow */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[680px] w-[960px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-[120px]"
          style={{ background: "radial-gradient(circle, #ff7700 0%, transparent 70%)" }}
        />

        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-center gap-[60px] px-4 sm:px-6 lg:px-8">
          <div className="flex max-w-[675px] flex-col items-center gap-4 text-center">
            <SectionTag label="How does SMM Panel Work?" />
            <h2 className="font-mono text-[24px] font-medium leading-[1.35] text-[#f7f2f2] sm:text-[28px]">
              Want to start placing orders on our panel? Follow these easy steps.
            </h2>
          </div>

          {/* 5-Step Grid */}
          <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-x-[60px] lg:gap-y-[52px]">
            {HOW_TO_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative flex items-start pl-4"
              >
                {/* Left Step Indicator */}
                <div className="absolute left-0 top-9 z-20">
                  <StepBars count={item.step} />
                </div>

                {/* Card */}
                <div className="card-gold-border relative flex w-full flex-col justify-between gap-6 overflow-hidden rounded-[20px] p-8 pl-10">
                  {/* Subtle top-right light */}
                  <div
                    className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-10"
                    style={{ background: "radial-gradient(circle, #ffffff 0%, transparent 70%)" }}
                  />

                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-[22px] font-semibold text-[#f7f2f2] sm:text-[24px]">
                        {item.title}
                      </h3>
                      <span className="font-mono text-xs font-semibold text-[#ff8a3d]/80">
                        0{item.step}
                      </span>
                    </div>
                    <p className="text-[14px] font-medium leading-[1.6] text-[#d2d2d2]">
                      {item.description}
                    </p>
                  </div>

                  <div>
                    <button
                      onClick={() => onOpenAuth("signup")}
                      className={
                        item.primary
                          ? "btn-orange inline-flex h-[56px] items-center justify-center gap-2 rounded-xl px-7 text-[15px] font-semibold text-[#f7f2f2] cursor-pointer"
                          : "btn-outline-gold inline-flex h-[56px] items-center justify-center gap-2 rounded-xl px-7 text-[15px] font-semibold text-[#ff8a3d] cursor-pointer"
                      }
                    >
                      {item.primary && <Lock className="h-4 w-4" />}
                      <span>{item.cta}</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <button
            onClick={() => onOpenAuth("signup")}
            className="btn-orange inline-flex h-[56px] items-center justify-center gap-2 rounded-xl px-7 text-[16px] font-semibold text-[#f7f2f2] cursor-pointer"
          >
            <span>Get Started</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Payment Methods Orbital Section */}
      <section className="relative w-full overflow-hidden bg-[#0a0909] py-20">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center px-4 sm:px-6 lg:px-8">
          <div className="flex max-w-[885px] flex-col items-center gap-4 text-center">
            <SectionTag label="Payment Methods" />
            <h2 className="font-mono text-[24px] font-medium leading-[1.35] text-[#f7f2f2] sm:text-[28px]">
              10+ Payment Methods Available For International User and Local Users
            </h2>
            <p className="max-w-[673px] text-[14px] font-medium leading-[1.6] text-[#d2d2d2]">
              Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet,
              Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus, and MeghnaPlay
              — all accepted. Every transaction is verified through Pay Station and EPS gateways.
            </p>
            <button
              onClick={() => onOpenAuth("signup")}
              className="btn-orange mt-4 inline-flex h-[56px] items-center justify-center gap-2 rounded-xl px-7 text-[16px] font-semibold text-[#f7f2f2] cursor-pointer"
            >
              <span>Create An Account</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Orbital Arcs Showcase */}
          <div className="relative mt-10 h-[380px] w-full max-w-[1160px] sm:h-[460px]">
            {/* Concentric SVG Arcs */}
            <svg
              viewBox="0 0 1200 460"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="arcGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(255,138,61,0.05)" />
                  <stop offset="100%" stopColor="rgba(255,138,61,0.45)" />
                </linearGradient>
              </defs>
              <ellipse
                cx="600"
                cy="420"
                rx="340"
                ry="220"
                stroke="url(#arcGrad)"
                strokeWidth="1.2"
                fill="rgba(255,138,61,0.04)"
              />
              <ellipse
                cx="600"
                cy="430"
                rx="490"
                ry="310"
                stroke="url(#arcGrad)"
                strokeWidth="1.2"
                fill="rgba(255,138,61,0.03)"
              />
              <ellipse
                cx="600"
                cy="440"
                rx="580"
                ry="380"
                stroke="url(#arcGrad)"
                strokeWidth="1.2"
                fill="rgba(255,138,61,0.02)"
              />
            </svg>

            {/* Floating Payment Nodes */}
            {ORBIT_PAYMENTS.map((pm, idx) => (
              <motion.div
                key={pm.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ scale: 1.14, y: -4 }}
                title={pm.name}
                className={`absolute ${pm.pos} flex h-14 w-14 items-center justify-center rounded-full border border-white/60 bg-[#e8ebee] shadow-[0_8px_28px_rgba(255,138,61,0.25)] sm:h-20 sm:w-20`}
              >
                {pm.img ? (
                  <img src={pm.img} alt={pm.name} className="h-9 w-9 object-contain sm:h-12 sm:w-12" />
                ) : (
                  <span
                    className="text-center text-[10px] font-extrabold tracking-tight sm:text-xs"
                    style={{ color: pm.color }}
                  >
                    {pm.label}
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
