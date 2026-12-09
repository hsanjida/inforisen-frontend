"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Lock, Mail, User, ArrowUpRight, CheckCircle2 } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  mode: "signin" | "signup";
  onClose: () => void;
  onSwitchMode: (mode: "signin" | "signup") => void;
}

export function AuthModal({ isOpen, mode, onClose, onSwitchMode }: AuthModalProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", duration: 0.4 }}
            onClick={(e) => e.stopPropagation()}
            className="card-gold-border relative w-full max-w-md rounded-2xl p-6 sm:p-8 shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-[#d2d2d2] hover:bg-white/10 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-6">
              <span className="inline-block rounded-lg border border-[#8f542e] bg-[#231f20] px-3 py-1 text-xs font-semibold text-[#ff8a3d]">
                Inforisen SMM Panel
              </span>
              <h3 className="mt-3 font-mono text-2xl font-medium text-[#f7f2f2]">
                {mode === "signin" ? "Welcome Back" : "Create An Account"}
              </h3>
              <p className="mt-1 text-sm text-[#d2d2d2]">
                {mode === "signin"
                  ? "Sign in to manage your orders, API keys, and balance."
                  : "Deposit $100 and get a 5% Bonus instantly."}
              </p>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <CheckCircle2 className="h-12 w-12 text-[#4bf2b7]" />
                <p className="mt-3 text-base font-semibold text-[#f7f2f2]">
                  {mode === "signin" ? "Signed in successfully!" : "Account created!"}
                </p>
                <p className="mt-1 text-sm text-[#d2d2d2]">Redirecting to your dashboard...</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "signup" && (
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#d2d2d2]">
                      Username
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#ff8a3d]" />
                      <input
                        type="text"
                        required
                        placeholder="your_username"
                        className="w-full rounded-xl border border-[#8f542e]/60 bg-[#141111] py-3 pl-10 pr-4 text-sm text-[#f7f2f2] placeholder-[#8c8c8c] outline-none focus:border-[#ff8a3d]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#d2d2d2]">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#ff8a3d]" />
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#8f542e]/60 bg-[#141111] py-3 pl-10 pr-4 text-sm text-[#f7f2f2] placeholder-[#8c8c8c] outline-none focus:border-[#ff8a3d]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#d2d2d2]">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#ff8a3d]" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-[#8f542e]/60 bg-[#141111] py-3 pl-10 pr-4 text-sm text-[#f7f2f2] placeholder-[#8c8c8c] outline-none focus:border-[#ff8a3d]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-orange mt-2 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold text-[#f7f2f2]"
                >
                  {mode === "signin" ? "Sign In" : "Create An Account"}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}

            <p className="mt-5 text-center text-xs text-[#d2d2d2]">
              {mode === "signin" ? "Don't have an account? " : "Already have an account? "}
              <button
                type="button"
                onClick={() => onSwitchMode(mode === "signin" ? "signup" : "signin")}
                className="font-semibold text-[#ff8a3d] hover:underline"
              >
                {mode === "signin" ? "Sign Up" : "Sign In"}
              </button>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
