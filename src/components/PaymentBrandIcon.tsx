"use client";

import React from "react";

export type PaymentBrandId =
  | "visa"
  | "mastercard"
  | "amex"
  | "unionpay"
  | "bkash"
  | "nagad";

export function PaymentBrandSvg({
  brand,
  className = "h-10 w-auto",
}: {
  brand: PaymentBrandId;
  className?: string;
}) {
  switch (brand) {
    case "visa":
      return (
        <svg viewBox="0 0 80 34" className={className} fill="none">
          <text
            x="40"
            y="24"
            textAnchor="middle"
            fill="#1d5b99"
            fontFamily="Inter, sans-serif"
            fontWeight="900"
            fontStyle="italic"
            fontSize="24"
            letterSpacing="-1"
          >
            VISA
          </text>
          <rect x="10" y="29" width="60" height="3" rx="1.5" fill="#e7a83a" />
        </svg>
      );
    case "mastercard":
      return (
        <svg viewBox="0 0 66 40" className={className} fill="none">
          <circle cx="22" cy="20" r="16" fill="#ea001b" />
          <circle cx="44" cy="20" r="16" fill="#f79f1a" />
          <path
            d="M33 7.5A15.95 15.95 0 0 0 28 20c0 5.05 2.34 9.55 6 12.5a15.95 15.95 0 0 0 0-25Z"
            fill="#ff5f01"
          />
        </svg>
      );
    case "amex":
      return (
        <svg viewBox="0 0 110 34" className={className} fill="none">
          <text
            x="55"
            y="15"
            textAnchor="middle"
            fill="#006fcf"
            fontFamily="Inter, sans-serif"
            fontWeight="900"
            fontSize="12"
            letterSpacing="0.6"
          >
            AMERICAN
          </text>
          <text
            x="55"
            y="29"
            textAnchor="middle"
            fill="#006fcf"
            fontFamily="Inter, sans-serif"
            fontWeight="900"
            fontSize="12"
            letterSpacing="0.6"
          >
            EXPRESS
          </text>
        </svg>
      );
    case "unionpay":
      return (
        <svg viewBox="0 0 68 42" className={className} fill="none">
          <path d="M8 4h22l-5 34H3L8 4Z" fill="#e4363a" />
          <path d="M27 4h20l-5 34H22L27 4Z" fill="#004a87" />
          <path d="M44 4h21l-5 34H39L44 4Z" fill="#008286" />
          <text
            x="34"
            y="25"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="10"
          >
            UnionPay
          </text>
        </svg>
      );
    case "bkash":
      return (
        <svg viewBox="0 0 92 38" className={className} fill="none">
          <path d="M56 5L72 15L60 22L56 5Z" fill="#e2136e" />
          <path d="M72 15L84 12L76 23L60 22L72 15Z" fill="#d12053" />
          <path d="M56 5L47 16L60 22L56 5Z" fill="#9e1638" />
          <text
            x="25"
            y="26"
            textAnchor="middle"
            fill="#e2136e"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="16"
          >
            bKash
          </text>
        </svg>
      );
    case "nagad":
      return (
        <svg viewBox="0 0 92 38" className={className} fill="none">
          <circle cx="18" cy="19" r="12" fill="#f7941d" />
          <path d="M12 19c4-6 10-6 12 0-4 2-8 2-12 0Z" fill="#ed1c24" />
          <text
            x="60"
            y="25"
            textAnchor="middle"
            fill="#ed1c24"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="17"
          >
            Nagad
          </text>
        </svg>
      );
  }
}
