"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import { HOW_TO_STEPS } from "@/data/inforisenData";
import { SectionTag } from "./SectionTag";
import { PaymentBrandSvg, type PaymentBrandId } from "./PaymentBrandIcon";

interface Props {
  onOpenAuth: (mode: "signin" | "signup") => void;
}

const ROMAN = ["I", "II", "III", "IV", "V"];

function StepBars({ count }: { count: number }) {
  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-gradient-to-b from-[#ff8a3d] to-[#fe6511]/85 text-[13px] font-bold tracking-tight text-white shadow-md">
      {ROMAN[count - 1] ?? count}
    </div>
  );
}

const ORBIT_PAYMENTS: {
  name: string;
  brand?: PaymentBrandId;
  img?: string;
  pos: string;
}[] = [
  { name: "American Express", brand: "amex", pos: "left-[23.6%] top-[24.5%]" },
  { name: "Mastercard", brand: "mastercard", pos: "left-[76.4%] top-[24.5%]" },
  { name: "NexusPay", img: "/figma/22a5808a3ac41488cab7b6707c93c71d4afd3a9f.png", pos: "left-[50%] top-[40.1%]" },
  { name: "bKash", brand: "bkash", pos: "left-[34%] top-[60.5%]" },
  { name: "Nagad", brand: "nagad", pos: "left-[66%] top-[60.5%]" },
  { name: "Visa", brand: "visa", pos: "left-[11.5%] top-[74.5%]" },
  { name: "UnionPay", brand: "unionpay", pos: "left-[50%] top-[87.4%]" },
  { name: "Upay", img: "/figma/238d4244d7ae205f7737f0f05d74e3a07e530fa9.png", pos: "left-[88.5%] top-[74.5%]" },
];

export function HowToUseAndPayments({ onOpenAuth }: Props) {
  return (
    <>
      {/* How to Use Our SMM Panel */}
      <section className="relative w-full overflow-hidden bg-black py-20">
        <img
          src="/figma/how-to-world-map.svg"
          alt=""
          className="pointer-events-none absolute left-1/2 top-44 w-[1360px] max-w-none -translate-x-1/2 opacity-30"
        />
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[680px] w-[960px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-[120px]"
          style={{ background: "radial-gradient(circle, #ff7700 0%, transparent 70%)" }}
        />

        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-center gap-[60px] px-4 sm:px-6 lg:px-8">
          <div className="flex max-w-[675px] flex-col items-center gap-4 text-center">
            <SectionTag label="How does SMM Panel Work?" />
            <h2 className="font-mono text-[24px] font-medium leading-[1.35] text-[#f7f2f2] sm:text-[28px]">
              Want to start placing orders on our panel?
              <br />
              <span className="text-[#ff8a3d]">Follow these easy steps.</span>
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
                  {/* 4-point diamond grid pattern matching Figma Abstract Design */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-[0.07]"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='26' viewBox='0 0 26 26'%3E%3Cpath d='M13 2C13.6 9.4 16.6 12.4 24 13C16.6 13.6 13.6 16.6 13 24C12.4 16.6 9.4 13.6 2 13C9.4 12.4 12.4 9.4 13 2Z' fill='rgba(255,255,255,0.55)'/%3E%3C/svg%3E")`,
                      backgroundSize: "26px 26px",
                      maskImage: "radial-gradient(ellipse at 75% 50%, black 15%, transparent 75%)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse at 75% 50%, black 15%, transparent 75%)",
                    }}
                  />

                  <div className="relative z-10 flex flex-col gap-3">
                    <h3 className="text-[22px] font-semibold text-[#f7f2f2] sm:text-[24px]">
                      {item.title}
                    </h3>
                    <p className="text-[14px] font-medium leading-[1.6] text-[#d2d2d2]">
                      {item.description}
                    </p>
                  </div>

                  <div className="relative z-10">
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
      <section className="relative w-full overflow-hidden bg-black py-20">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center px-4 sm:px-6 lg:px-8">
          <div className="flex max-w-[885px] flex-col items-center gap-4 text-center">
            <SectionTag label="Payment Methods" />
            <h2 className="font-mono text-[24px] font-medium leading-[1.35] text-[#f7f2f2] sm:text-[28px]">
              <span className="text-[#ff8a3d]">10+ Payment Methods Available</span>
              <br />
              For International User and Local Users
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

          {/* Orbital Arcs Showcase (exact Figma 1400x524 proportions) */}
          <div className="relative mt-6 h-[340px] w-full max-w-[1400px] sm:h-[460px] lg:h-[524px]">
            <svg
              viewBox="0 0 1400 524"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="arcGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="15%" stopColor="rgba(250,250,243,0.0)" />
                  <stop offset="100%" stopColor="rgba(250,250,243,0.85)" />
                </linearGradient>
                <linearGradient id="arcFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(250,250,243,0.0)" />
                  <stop offset="100%" stopColor="rgba(255,138,61,0.18)" />
                </linearGradient>
              </defs>
              <ellipse
                cx="700"
                cy="92"
                rx="386"
                ry="118"
                stroke="url(#arcGrad)"
                strokeWidth="1.2"
                fill="url(#arcFill)"
              />
              <ellipse
                cx="700"
                cy="165"
                rx="560"
                ry="171"
                stroke="url(#arcGrad)"
                strokeWidth="1.2"
                fill="url(#arcFill)"
              />
              <ellipse
                cx="700"
                cy="245"
                rx="699"
                ry="213"
                stroke="url(#arcGrad)"
                strokeWidth="1.2"
                fill="url(#arcFill)"
              />
            </svg>

            {[
              "left-[30%] top-[33.5%]",
              "left-[60%] top-[38.5%]",
              "left-[14.5%] top-[48%]",
              "left-[50%] top-[64.1%]",
              "left-[77.5%] top-[56.5%]",
              "left-[27.5%] top-[83%]",
              "left-[61%] top-[86.2%]",
            ].map((dotPos, idx) => (
              <span
                key={idx}
                className={`pointer-events-none absolute ${dotPos} -translate-x-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]`}
              />
            ))}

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
                className={`absolute ${pm.pos} -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full border border-white/60 bg-[#e8ebee] shadow-[0_8px_28px_rgba(255,138,61,0.25)] sm:h-20 sm:w-20`}
              >
                {pm.img ? (
                  <img src={pm.img} alt={pm.name} className="h-9 w-9 object-contain sm:h-12 sm:w-12" />
                ) : pm.brand ? (
                  <PaymentBrandSvg brand={pm.brand} className="h-7 w-11 sm:h-9 sm:w-14 object-contain" />
                ) : null}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
