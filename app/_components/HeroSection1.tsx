"use client";
import React from "react";
import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { Scale, Shield, Users, FileText } from "lucide-react";
import Link from "next/link";

const words = "Justice Through Expertise and Dedication";

const services = [
  {
    icon: Scale,
    title: "Civil Law",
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
    icon: FileText,
    title: "Service Matters",
    description: "Government & tax matters",
  },
  {
    icon: FileText,
    title: "Matrimonial Matters",
    description: "Divorce, inheritance & property",
  },
  {
    icon: FileText,
    title: "Board Of Revenue, U.P.",
    description: "Government & tax matters",
  },
];

const HeroSection1 = () => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      {/* Spotlights */}
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />
      <Spotlight className="top-10 left-full h-[80vh] w-[50vw]" fill="purple" />
      <Spotlight className="top-28 left-80 h-[80vh] w-[50vw]" fill="blue" />

      {/* Main content */}
      <div className="relative z-10 w-full max-w-7xl px-4 md:px-8 pt-20 md:pt-0 mx-auto text-center">
        {/* Heading with Scale Icon */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <Scale className="w-12 h-12 text-blue-400" />
          <h1 className="text-3xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            S.P. Singh & Associates
          </h1>
        </div>
        <p className="text-xl md:text-2xl text-neutral-300 mb-8">
          Advocates & Legal Consultants
        </p>

        {/* Text generate effect */}
        <TextGenerateEffect
          words={words}
          className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-neutral-50 to-neutral-400 mb-6"
        />

        {/* Subheading */}
        <p className="text-lg md:text-2xl text-neutral-400 mb-8">
          Comprehensive Legal Representation with Integrity and Excellence
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Link href="/contact">
            <HoverBorderGradient
              containerClassName="rounded-full"
              as="button"
              className="flex items-center space-x-2 px-8 py-3 hover:brightness-110 transition"
            >
              <span>Book Consultation</span>
            </HoverBorderGradient>
          </Link>
          <Link href="/practice-areas">
            <button className="px-8 py-3 rounded-full border border-neutral-700 text-neutral-300 hover:bg-neutral-800/50 transition-colors duration-200">
              Our Services
            </button>
          </Link>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group relative p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 hover:border-blue-400 transition-all duration-300 hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <service.icon className="w-10 h-10 text-neutral-400 group-hover:text-blue-400 transition-colors duration-300 mb-3 mx-auto" />
              <h3 className="font-semibold text-neutral-200 mb-1">{service.title}</h3>
              <p className="text-neutral-500 group-hover:text-neutral-400 transition-colors duration-300">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        {/* <div className="flex flex-wrap justify-center gap-8 mt-16 text-center">
          <div className="flex flex-col items-center">
            <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              15+
            </div>
            <div className="text-sm text-neutral-500 mt-1">Years Experience</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              500+
            </div>
            <div className="text-sm text-neutral-500 mt-1">Cases Won</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              100%
            </div>
            <div className="text-sm text-neutral-500 mt-1">Client Satisfaction</div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default HeroSection1;
