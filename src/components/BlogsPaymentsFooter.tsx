"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BLOG_POSTS, EPS_LOGOS, PAY_STATION_LOGOS, type GatewayLogoItem } from "@/data/inforisenData";
import { SectionTag } from "./SectionTag";
import { PaymentBrandSvg } from "./PaymentBrandIcon";

interface Props {
  onOpenAuth: (mode: "signin" | "signup") => void;
}

const FOOTER_SOCIALS = [
  { name: "Facebook", src: "/figma/08791c396bb1255b50c84a0db31acf5a2378faef.png" },
  { name: "Instagram", src: "/figma/b81553169093a0106e17014a1876bc88e9126eea.png" },
  { name: "LinkedIn", src: "/figma/f5230a12e7faedd81e3dc1c781a3dde7cdb2bef8.png" },
  { name: "X (Twitter)", src: "/figma/06117788ca1a5c7e20686ac93645f6fec7015838.png" },
  { name: "TikTok", src: "/figma/26df8d70839a069a7c635a6731d4291465a8ca44.png" },
  { name: "Telegram", src: "/figma/2a9cb832610861116a0611b50f9dad15a319ff37.png" },
];

export function BlogsPaymentsFooter({ onOpenAuth }: Props) {
  return (
    <>
      {/* Our Blogs */}
      <section id="blogs" className="relative w-full overflow-hidden bg-black py-24">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-[60px] px-4 sm:px-6 lg:px-8">
          <div className="flex max-w-[619px] flex-col items-center gap-4 text-center">
            <SectionTag label="Our Blogs" />
            <h2 className="font-mono text-[24px] font-medium leading-[1.35] text-[#f7f2f2] sm:text-[28px]">
              Recently Posted Blog
            </h2>
            <p className="text-[14px] font-medium leading-[1.6] text-[#d2d2d2]">
              This section addresses frequently asked questions to help you better understand our
              services, timelines, and how we deliver consistent, high-quality results.
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-[31px]">
            {BLOG_POSTS.map((post, idx) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="group flex flex-col gap-6"
              >
                {/* Thumbnail */}
                <div className="card-gold-border relative h-[280px] w-full overflow-hidden rounded-[20px] sm:h-[326px]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-6 right-6 rounded-full bg-[#f7f2f2] px-3 py-1 text-[12px] font-medium text-[#ff8a3d] shadow-md">
                    {post.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-between gap-6">
                  <div className="flex flex-col gap-2">
                    <span className="text-[14px] font-medium text-[#ff8a3d]">{post.date}</span>
                    <h3 className="text-[20px] font-semibold leading-[1.4] text-[#f7f2f2] group-hover:text-[#ff8a3d] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-[14px] leading-[1.6] text-[#d2d2d2]">{post.excerpt}</p>
                  </div>

                  <button
                    onClick={() => onOpenAuth("signup")}
                    className="inline-flex w-fit items-center gap-2 text-[16px] font-semibold text-[#ff8a3d] hover:underline cursor-pointer"
                  >
                    <span>Read More</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          <button
            onClick={() => onOpenAuth("signup")}
            className="btn-orange inline-flex h-[56px] items-center justify-center gap-2 rounded-xl px-7 text-[16px] font-semibold text-[#f7f2f2] cursor-pointer"
          >
            <span>View Our All Blog Post</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Payment Logos Grid: Pay Station + EPS */}
      <section id="payments" className="relative w-full bg-black pb-24 pt-12">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-[120px] px-4 sm:px-6 lg:px-8">
          {/* Pay Station */}
          <div className="relative rounded-[20px] border border-[#ff8a3d]/70 bg-black p-6 pt-14 sm:p-10 sm:pt-14">
            <div className="absolute -top-11 left-6 flex items-center gap-3 rounded-2xl bg-black px-5 py-1.5 sm:left-24">
              <div className="flex flex-col">
                <span className="text-[16px] font-bold leading-6 text-[#f7f2f2]">Verified by</span>
                <img
                  src="/figma/paystation-logo.png"
                  alt="PayStation"
                  className="h-[52px] w-auto object-contain brightness-150 saturate-150"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {PAY_STATION_LOGOS.map((pm: GatewayLogoItem) => (
                <div
                  key={pm.name}
                  className="group relative flex h-[100px] items-center justify-center overflow-hidden rounded-xl border border-[#8f542e]/80 bg-black p-4 transition-all hover:border-[#ff8a3d]"
                >
                  <svg
                    viewBox="0 0 120 100"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-20 blur-[6px] transition-opacity group-hover:opacity-40"
                    fill="none"
                  >
                    <path
                      d="M95 4L42 46L76 54L24 96"
                      stroke="#ff8a3d"
                      strokeWidth="14"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {pm.img ? (
                    <img
                      src={pm.img}
                      alt={pm.name}
                      className="relative z-10 h-12 w-auto max-w-[96px] object-contain"
                    />
                  ) : pm.brand ? (
                    <PaymentBrandSvg brand={pm.brand} className="relative z-10 h-9 w-auto max-w-[100px]" />
                  ) : null}
                </div>
              ))}
            </div>
          </div>

          {/* EPS */}
          <div className="relative rounded-[20px] border border-[#ff8a3d]/70 bg-black p-6 pt-16 sm:p-10 sm:pt-16">
            <div className="absolute -top-14 left-6 flex items-center gap-4 rounded-2xl bg-black px-6 py-1 sm:left-24">
              <span className="text-[32px] font-bold leading-none text-[#0d6b4f] sm:text-[42px]">
                Pay With
              </span>
              <img
                src="/figma/99b20de0cca71f26a3409f8f1817701b9bdeaaa4.png"
                alt="EPS"
                className="h-[80px] w-auto object-contain sm:h-[108px]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {EPS_LOGOS.map((pm: GatewayLogoItem, idx: number) => (
                <div
                  key={`${pm.name}-${idx}`}
                  className="group relative flex h-[100px] items-center justify-center overflow-hidden rounded-xl border border-[#8f542e]/80 bg-black p-4 transition-all hover:border-[#ff8a3d]"
                >
                  <svg
                    viewBox="0 0 120 100"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-20 blur-[6px] transition-opacity group-hover:opacity-40"
                    fill="none"
                  >
                    <path
                      d="M95 4L42 46L76 54L24 96"
                      stroke="#ff8a3d"
                      strokeWidth="14"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {pm.img ? (
                    <img
                      src={pm.img}
                      alt={pm.name}
                      className="relative z-10 h-12 w-auto max-w-[96px] object-contain"
                    />
                  ) : pm.brand ? (
                    <PaymentBrandSvg brand={pm.brand} className="relative z-10 h-9 w-auto max-w-[100px]" />
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="relative w-full overflow-hidden bg-black pt-24">
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[720px] opacity-40"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, #ffebd4 0%, #ff8a3d 32%, transparent 72%)",
          }}
        />

        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col gap-12 px-4 sm:px-6 lg:px-8">
          <div className="relative flex flex-col justify-between gap-8 pb-10 lg:flex-row lg:items-center">
            <div className="flex max-w-[480px] flex-col gap-4">
              <svg viewBox="0 0 280 54" className="h-[48px] w-[250px] overflow-visible" aria-label="Inforisen">
                <defs>
                  <linearGradient id="footerTopLogoGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#fdf5a6" />
                    <stop offset="100%" stopColor="#ff8a3d" />
                  </linearGradient>
                </defs>
                <text
                  x="0"
                  y="42"
                  fill="none"
                  stroke="url(#footerTopLogoGrad)"
                  strokeWidth="1.2"
                  className="font-[family-name:var(--font-inter)] text-[44px] font-extrabold tracking-tight"
                >
                  Inforisen
                </text>
              </svg>
              <p className="text-[14px] leading-[1.6] text-[#d2d2d2]">
                We are the World&apos;s best and cheapest wholesale SMM Panel services provider. All
                of our panels are cost-effective and genuine, with no bots or fake content.
              </p>
            </div>
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px]"
              style={{ background: "linear-gradient(90deg, #fdf5a6 0%, #ff8a3d 100%)" }}
            />

            <div className="flex flex-col gap-3">
              <h3 className="text-[18px] text-[#ff8a3d]">Follow Us On Social Media</h3>
              <div className="flex flex-wrap items-center gap-2">
                {FOOTER_SOCIALS.map((soc) => (
                  <a
                    key={soc.name}
                    href="#services"
                    title={soc.name}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#ff8a3d]/60 bg-[#231f20] transition-transform hover:-translate-y-0.5 hover:border-[#fdf5a6]"
                  >
                    <img src={soc.src} alt={soc.name} className="h-5 w-5 object-contain" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* 5-Column Links Grid */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {/* Address & Email */}
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <h4 className="text-[18px] font-semibold text-[#ff8a3d]">Address</h4>
                <p className="text-[15px] leading-[1.6] text-[#d2d2d2]">
                  Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="text-[18px] font-semibold text-[#ff8a3d]">Email</h4>
                <a
                  href="mailto:info@dummy.com"
                  className="text-[15px] text-[#d2d2d2] hover:text-[#ff8a3d] transition-colors"
                >
                  info@dummy.com
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col gap-5">
              <h4 className="text-[18px] font-semibold text-[#ff8a3d]">Quick Links</h4>
              <ul className="flex flex-col gap-3 text-[15px] text-[#d2d2d2]">
                <li>
                  <a href="#home" className="hover:text-[#ff8a3d] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#ff8a3d] transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => onOpenAuth("signup")}
                    className="hover:text-[#ff8a3d] transition-colors cursor-pointer"
                  >
                    Sign Up
                  </button>
                </li>
              </ul>
            </div>

            {/* Help */}
            <div className="flex flex-col gap-5">
              <h4 className="text-[18px] font-semibold text-[#ff8a3d]">Help</h4>
              <ul className="flex flex-col gap-3 text-[15px] text-[#d2d2d2]">
                <li>
                  <a href="#features" className="hover:text-[#ff8a3d] transition-colors">
                    API
                  </a>
                </li>
                <li>
                  <a href="#payments" className="hover:text-[#ff8a3d] transition-colors">
                    Payment Method
                  </a>
                </li>
                <li>
                  <a href="#blogs" className="hover:text-[#ff8a3d] transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#ff8a3d] transition-colors">
                    Tutorial Video
                  </a>
                </li>
              </ul>
            </div>

            {/* Our Services */}
            <div className="flex flex-col gap-5">
              <h4 className="text-[18px] font-semibold text-[#ff8a3d]">Our Services</h4>
              <ul className="flex flex-col gap-3 text-[15px] text-[#d2d2d2]">
                {[
                  "Facebook SMM Panel",
                  "Youtube SMM Channel",
                  "TikTok SMM Channel",
                  "X(Twitter) SMM Channel",
                  "Telegram SMM Channel",
                  "Spotify SMM Channel",
                ].map((s) => (
                  <li key={s}>
                    <a href="#services" className="hover:text-[#ff8a3d] transition-colors">
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Service Area */}
            <div className="flex flex-col gap-5">
              <h4 className="text-[18px] font-semibold text-[#ff8a3d]">Service Area</h4>
              <ul className="flex flex-col gap-3 text-[15px] text-[#d2d2d2]">
                {[
                  "SMM Panel BD",
                  "SMM Panel UK",
                  "SMM Panel India",
                  "SMM Panel Indonesia",
                  "SMM Panel Thailand",
                  "SMM Panel Pakistan",
                ].map((area) => (
                  <li key={area}>
                    <a href="#countries" className="hover:text-[#ff8a3d] transition-colors">
                      {area}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 pt-6 text-[14px] text-[#f7f2f2] md:flex-row md:items-center">
            <p>
              © Copyright 2026 inforisen | Owned and Operated by IT ORM | Trade License
              (TRAD/CHTG/001212/2025)
            </p>
            <div className="flex items-center gap-5">
              <a href="#faq" className="hover:text-[#ff8a3d] transition-colors">
                Privacy Policy
              </a>
              <a href="#faq" className="hover:text-[#ff8a3d] transition-colors">
                Terms &amp; Conditions
              </a>
            </div>
          </div>
        </div>

        <div className="relative mt-16 flex h-[230px] w-full items-start justify-center overflow-hidden pt-2 sm:h-[310px] sm:pt-4">
          <div
            className="pointer-events-none absolute -bottom-12 left-1/2 h-[220px] w-[720px] -translate-x-1/2 rounded-full opacity-80 blur-[55px]"
            style={{
              background:
                "radial-gradient(ellipse at 50% 100%, #ffffff 0%, #ffebd4 24%, #ff8a3d 55%, transparent 80%)",
            }}
          />

          <svg
            viewBox="0 0 1120 200"
            className="relative z-0 w-[86%] max-w-[1095px] select-none overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="footerWordmarkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fdf5a6" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#ff8a3d" stopOpacity="0.82" />
              </linearGradient>
            </defs>
            <text
              x="50%"
              y="155"
              textAnchor="middle"
              fill="none"
              stroke="url(#footerWordmarkGrad)"
              strokeWidth="2.2"
              className="font-[family-name:var(--font-inter)] text-[168px] font-extrabold tracking-tight"
            >
              Inforisen
            </text>
          </svg>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-[22px] w-full border-t border-white/10 sm:h-[30px]"
                style={{
                  backdropFilter: "blur(3px)",
                  WebkitBackdropFilter: "blur(3px)",
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.025) 0%, rgba(255,255,255,0.005) 55%, rgba(0,0,0,0.08) 100%)",
                }}
              />
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
