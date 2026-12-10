"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { COUNTRIES, COUNTRY_FLAGS, FAQS } from "@/data/inforisenData";
import { SectionTag } from "./SectionTag";

interface Props {
  onOpenAuth: (mode: "signin" | "signup") => void;
}

export function CountriesAndFaq({ onOpenAuth }: Props) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* Best SMM Panel Provider By Countries */}
      <section id="countries" className="relative w-full overflow-hidden bg-black py-24">
        <div
          className="pointer-events-none absolute -left-48 top-1/2 h-[720px] w-[520px] -translate-y-1/2 rounded-full opacity-25 blur-[130px]"
          style={{ background: "radial-gradient(circle, #ff8a3d 0%, transparent 70%)" }}
        />
        <div
          className="pointer-events-none absolute -right-48 top-1/2 h-[720px] w-[520px] -translate-y-1/2 rounded-full opacity-25 blur-[130px]"
          style={{ background: "radial-gradient(circle, #ff8a3d 0%, transparent 70%)" }}
        />

        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-center gap-16 px-4 sm:px-6 lg:px-8">
          <div className="flex max-w-[885px] flex-col items-center gap-4 text-center">
            <SectionTag label="SMM Panel Provider" />
            <h2 className="font-mono text-[24px] font-medium leading-[1.35] text-[#f7f2f2] sm:text-[28px]">
              Best SMM Panel Provider <span className="text-[#ff8a3d]">By Countries</span>
            </h2>
            <p className="max-w-[585px] text-[14px] font-medium leading-[1.6] text-[#d2d2d2]">
              The best SMM panel provider by country varies based on specific needs and
              preferences, but several stand out in key regions
            </p>
          </div>

          <div className="relative w-full">
            <div
              className="pointer-events-none absolute bottom-14 left-1/2 top-14 hidden w-[2px] -translate-x-1/2 lg:block"
              style={{
                background: "linear-gradient(180deg, #fdf5a6 0%, #ff8a3d 100%)",
              }}
            />

            <div className="flex flex-col gap-8 lg:gap-12">
              {COUNTRIES.map((country, idx) => {
                const isLeft = country.side === "left";
                return (
                  <motion.div
                    key={country.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className={`relative flex w-full items-center ${
                      isLeft ? "lg:justify-start" : "lg:justify-end"
                    }`}
                  >
                    <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff8a3d] shadow-[0_0_20px_#ff8a3d] ring-4 ring-black lg:block" />

                    {/* Dotted horizontal connector line */}
                    <div
                      className={`pointer-events-none absolute top-1/2 hidden w-14 -translate-y-1/2 border-t-2 border-dotted border-[#ff8a3d]/80 lg:block ${
                        isLeft ? "right-1/2 mr-3" : "left-1/2 ml-3"
                      }`}
                    />

                    {/* Card + Outer Gold/Orange C-Bracket */}
                    <div className="relative w-full lg:w-[44%]">
                      <div
                        className={`pointer-events-none absolute -bottom-3 -top-3 hidden w-36 lg:block ${
                          isLeft
                            ? "-right-3 rounded-r-[24px] border-y-2 border-r-2 border-[#fdf5a6]/75"
                            : "-left-3 rounded-l-[24px] border-y-2 border-l-2 border-[#fdf5a6]/75"
                        }`}
                        style={{
                          maskImage: isLeft
                            ? "linear-gradient(90deg, transparent 0%, black 45%)"
                            : "linear-gradient(270deg, transparent 0%, black 45%)",
                          WebkitMaskImage: isLeft
                            ? "linear-gradient(90deg, transparent 0%, black 45%)"
                            : "linear-gradient(270deg, transparent 0%, black 45%)",
                        }}
                      />

                      <div className="card-gold-border relative z-10 w-full rounded-[20px] p-8 sm:p-10">
                        <h3 className="text-[20px] font-semibold text-[#ff8a3d]">{country.title}</h3>
                        <p className="mt-2 text-[14px] leading-[1.65] text-[#d2d2d2]">
                          {country.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Summary Card with 4 Flags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card-gold-border flex w-full max-w-[888px] flex-col items-center gap-4 rounded-2xl p-8 text-center"
          >
            <p className="text-[14px] font-medium leading-[1.6] text-[#f7f2f2]">
              These providers excel in their respective countries by offering tailored solutions,
              understanding local dynamics, and delivering results that meet the unique needs of
              businesses and individuals in the UK, USA, India, and Bangladesh.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              {COUNTRY_FLAGS.map((flag) => (
                <img
                  key={flag.name}
                  src={flag.src}
                  alt={flag.name}
                  title={flag.name}
                  className="h-[46px] w-[80px] rounded object-cover shadow-md sm:h-[58px] sm:w-[100px]"
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative w-full overflow-hidden bg-black py-24">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/figma/3b400dc60b5809e1050faf7199bb9a66dc115ae3.jpg"
            alt=""
            className="h-full w-full -scale-x-100 object-cover opacity-70"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.25) 45%, rgba(0,0,0,0.85) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Content */}
          <div className="flex flex-col items-start gap-8 lg:col-span-5">
            <div className="flex flex-col gap-4">
              <SectionTag label="Frequently Asked Question" align="left" />
              <h2 className="font-mono text-[26px] font-medium leading-[1.3] text-[#f7f2f2] sm:text-[28px]">
                <span className="text-[#ff8a3d]">Most Asked Questions</span>
                <br />
                On Our SMM Panel
              </h2>
              <p className="max-w-[300px] text-[14px] font-medium leading-[1.6] text-[#d2d2d2]">
                See our replies to some of the most asked questions about SMM panels.
              </p>
            </div>

            <button
              onClick={() => onOpenAuth("signup")}
              className="btn-orange inline-flex h-[56px] items-center justify-center gap-2 rounded-xl px-7 text-[16px] font-semibold text-[#f7f2f2] cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          {/* Right FAQ Accordion */}
          <div className="flex flex-col lg:col-span-7">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className={`transition-all duration-300 ${
                    isOpen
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
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[18px] font-semibold text-[#f7f2f2] sm:text-[20px]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isOpen ? "bg-[#f7f2f2] text-[#ff8a3d]" : "bg-[#ff8a3d] text-[#f7f2f2]"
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
                          {faq.answer}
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
    </>
  );
}
