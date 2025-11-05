"use client";
import React from "react";
import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import {
  Scale,
  Shield,
  Users,
  FileText,
  Landmark,
  HeartHandshake,
  Gavel,
  Building2,
  ScrollText
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const words = "Justice Through Expertise and Dedication";

const services = [
  {
    icon: Gavel,
    title: "High Court",
    description: "Litigation & appeals",
  },
  {
    icon: ScrollText,
    title: "District & Session Court",
    description: "Civil & criminal trials",
  },
  {
    icon: Scale,
    title: "Civil Matters",
    description: "Property, contracts & disputes",
  },
  {
    icon: Shield,
    title: "Criminal Defense",
    description: "Expert criminal representation",
  },
  {
    icon: Users,
    title: "Family Matters",
    description: "Divorce, custody & support",
  },
  {
    icon: Landmark,
    title: "Service Matters",
    description: "Government & employment issues",
  },
  {
    icon: HeartHandshake,
    title: "Matrimonial Matters",
    description: "Divorce, inheritance & property",
  },
  {
    icon: Building2,
    title: "Board Of Revenue, U.P.",
    description: "Revenue & tax appeals",
  },
];

const HeroSection1 = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black/[0.96] bg-grid-white/[0.02] text-center px-4 md:px-8">
      {/* Spotlights */}
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />
      <Spotlight className="top-10 left-full h-[80vh] w-[50vw]" fill="purple" />
      <Spotlight className="top-28 left-80 h-[80vh] w-[50vw]" fill="blue" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-7xl pt-20 md:pt-0 mx-auto"
      >
        {/* Title Section */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <Scale className="w-12 h-12 text-blue-400 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
          <h1 className="text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500">
            S.P. Singh & Associates
          </h1>
        </div>

        <p className="text-lg md:text-2xl text-neutral-300 tracking-wide mb-8">
          Advocates & Legal Consultants
        </p>

        <TextGenerateEffect
          words={words}
          className="text-2xl md:text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-b from-neutral-50 to-neutral-400 mb-6"
        />

        <p className="text-base md:text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed mb-10">
          Comprehensive Legal Representation with Integrity, Precision, and Unwavering Commitment
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <Link href="#contact">
            <HoverBorderGradient
              containerClassName="rounded-full"
              as="button"
              className="flex items-center space-x-2 px-8 py-3 font-medium hover:brightness-110 transition"
            >
              <span>Book Consultation</span>
            </HoverBorderGradient>
          </Link>
          <Link href="#practice-areas">
            <button className="px-8 py-3 rounded-full border border-neutral-700 text-neutral-300 hover:bg-neutral-800/50 hover:text-white transition-colors duration-200">
              Our Services
            </button>
          </Link>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="group relative p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-blue-400 transition-all duration-300 hover:scale-[1.05] hover:shadow-lg hover:shadow-blue-500/20 backdrop-blur-sm"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <service.icon className="w-10 h-10 text-neutral-400 group-hover:text-blue-400 transition-colors duration-300 mb-3 mx-auto" />
              <h3 className="font-semibold text-neutral-200 mb-1 text-lg">{service.title}</h3>
              <p className="text-neutral-500 group-hover:text-neutral-400 text-sm transition-colors duration-300">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default HeroSection1;
