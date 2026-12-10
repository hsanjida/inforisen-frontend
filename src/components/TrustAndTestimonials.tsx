"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/inforisenData";
import { SectionTag } from "./SectionTag";

const TRUST_PLATFORMS = [
  {
    name: "Google",
    stripeClass: "rotate-[35deg] -left-6 bottom-[-30px]",
    badge: (
      <div className="flex items-center font-serif text-[42px] font-bold tracking-tight leading-none">
        <span className="text-[#196eef]">G</span>
        <span className="text-[#de5744]">o</span>
        <span className="text-[#ffc01a]">o</span>
        <span className="text-[#196eef]">g</span>
        <span className="text-[#0aa561]">l</span>
        <span className="text-[#de5644]">e</span>
      </div>
    ),
  },
  {
    name: "Trustpilot",
    stripeClass: "rotate-0 left-1/2 -translate-x-1/2 bottom-[-40px]",
    badge: (
      <div className="flex items-center gap-2 text-[34px] font-bold text-[#f7f2f2] leading-none">
        <Star className="h-9 w-9 fill-[#00b67a] text-[#00b67a]" />
        <span>Trustpilot</span>
      </div>
    ),
  },
  {
    name: "Facebook",
    stripeClass: "-rotate-[35deg] -right-6 bottom-[-30px]",
    badge: (
      <div className="font-[family-name:var(--font-inter)] text-[40px] font-extrabold tracking-tight text-[#1877f2] leading-none">
        facebook
      </div>
    ),
  },
];

export function TrustAndTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [paused]);

  const progressPct = ((activeIndex + 1) / TESTIMONIALS.length) * 100;

  return (
    <>
      <section className="relative w-full overflow-hidden bg-black py-24">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/figma/why-choose-bg.svg"
            alt=""
            className="absolute left-1/2 top-[-720px] h-[2147px] w-[2147px] max-w-none -translate-x-1/2 opacity-25 blur-[40px]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.05) 45%, rgba(0,0,0,0.75) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-center gap-[60px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <SectionTag label="Why Choose Us" />
            <h2 className="font-mono text-[24px] font-medium leading-[1.35] text-[#f7f2f2] sm:text-[28px]">
              Why Users Choose Us?
            </h2>
          </div>

          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3 lg:gap-[30px]">
            {TRUST_PLATFORMS.map((platform, idx) => (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="relative flex h-[245px] flex-col items-center justify-center gap-6 overflow-hidden rounded-[20px] border border-[#ff8a3d]/55 bg-black/35 p-8 backdrop-blur-md"
                style={{
                  boxShadow: "inset 0 1px 0 rgba(253, 245, 166, 0.32)",
                }}
              >
                <img
                  src="/figma/7db53d081d9e16dfbc1d5ff18817be768299a487.png"
                  alt=""
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 mix-blend-overlay"
                />

                <div
                  className={`pointer-events-none absolute flex gap-5 opacity-45 blur-[8px] ${platform.stripeClass}`}
                >
                  <span className="h-[260px] w-4 bg-[#ff8a3d]" />
                  <span className="h-[280px] w-4 bg-gradient-to-b from-white to-[#d3d8df]" />
                  <span className="h-[260px] w-4 bg-[#ff8a3d]" />
                </div>

                <div className="relative z-10">{platform.badge}</div>

                <div className="relative z-10 flex items-center gap-1.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className="h-7 w-7 fill-[#ff8a3d] text-[#ff8a3d] drop-shadow-[0_0_8px_rgba(255,138,61,0.45)]"
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Feedback / Testimonials */}
      <section className="relative w-full overflow-hidden bg-black py-20">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-[60px] px-4 sm:px-6 lg:px-8">
          <div className="flex max-w-[885px] flex-col items-center gap-4 text-center">
            <SectionTag label="Testimonial" />
            <h2 className="font-mono text-[24px] font-medium leading-[1.35] text-[#f7f2f2] sm:text-[28px]">
              Client feedback on our
              <br />
              <span className="text-[#ff8a3d]">Cheap SMM Panel Services</span>
            </h2>
            <p className="max-w-[636px] text-[14px] font-medium leading-[1.6] text-[#d2d2d2]">
              Nothing speaks louder than the voices of satisfied customers. At inforisen, we pride
              ourselves on the positive impacts we&apos;ve made on our clients.
            </p>
          </div>

          {/* Testimonial Cards Carousel with Smooth Sliding Animation */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="w-full overflow-hidden"
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeIndex}
                custom={direction}
                initial={{ opacity: 0, x: direction * 70 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -70 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid w-full grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
              >
                {Array.from({ length: 3 }).map((_, offset) => {
                  const item = TESTIMONIALS[(activeIndex + offset) % TESTIMONIALS.length];
                  return (
                    <div key={`${item.name}-${offset}`} className="flex flex-col gap-3">
                      {/* Speech Bubble */}
                      <div className="relative">
                        <div className="card-gold-border flex min-h-[245px] flex-col gap-6 rounded-[20px] p-8 sm:p-10">
                          <div className="inline-flex w-fit items-center gap-1 rounded-lg bg-[#1a1a1a] px-2.5 py-2">
                            {Array.from({ length: 5 }).map((_, s) => (
                              <Star key={s} className="h-4 w-4 fill-white text-white" />
                            ))}
                          </div>
                          <p className="text-[14px] font-normal leading-[1.65] text-[#d2d2d2]">
                            {item.quote}
                          </p>
                        </div>
                        {/* Speech tip */}
                        <div className="ml-8 -mt-2 h-4 w-6 rotate-45 border-b border-r border-[#ff8a3d]/50 bg-[#231f20]" />
                      </div>

                      {/* Author */}
                      <div className="mt-2 flex items-center gap-3.5 pl-2">
                        <img
                          src={item.avatar}
                          alt={item.name}
                          className="h-[64px] w-[64px] rounded-full border-2 border-[#ff8a3d] object-cover"
                        />
                        <div className="flex flex-col">
                          <span className="text-[16px] font-semibold text-[#ff8a3d]">
                            {item.name}
                          </span>
                          <span className="text-[14px] text-[#d2d2d2]">{item.role}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Progress Bar & Controls */}
          <div className="flex w-full items-center gap-4">
            <button
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#8f542e] bg-[#231f20] text-[#f7f2f2] hover:border-[#ff8a3d] hover:text-[#ff8a3d] transition cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="relative h-2.5 flex-1 rounded-full bg-[#8c8c8c]/40">
              {/* 5 vertical tick markers */}
              <div className="pointer-events-none absolute inset-0 flex justify-between px-[16%]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="h-full w-[1px] bg-[#f1f1f1]/45" />
                ))}
              </div>
              <motion.div
                animate={{ width: `${progressPct}%` }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className="relative h-full rounded-full"
                style={{
                  background: "linear-gradient(90deg, #4bf2b7 0%, #ff8a3d 42%, #fdf5a6 96%)",
                }}
              >
                <span
                  className="absolute -right-2.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-black p-[2px] shadow-[0_0_10px_#ff7700]"
                  style={{
                    border: "2px solid transparent",
                    backgroundImage:
                      "linear-gradient(#000000, #000000), linear-gradient(135deg, #ff7700 0%, #7f60f9 100%)",
                    backgroundOrigin: "border-box",
                    backgroundClip: "padding-box, border-box",
                  }}
                />
              </motion.div>
            </div>

            <button
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#8f542e] bg-[#231f20] text-[#f7f2f2] hover:border-[#ff8a3d] hover:text-[#ff8a3d] transition cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
