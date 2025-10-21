"use client";
import React from "react";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { Star, Quote } from "lucide-react";

const ClientTestimonial = () => {
  const featuredTestimonials = [
    {
      quote: "S.P. Singh & Associates handled my property dispute with exceptional professionalism. Their attention to detail and strategic approach resulted in a favorable outcome. I highly recommend their services.",
      name: "Rajesh Kumar",
      designation: "Business Owner",
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    },
    {
      quote: "During my divorce proceedings, the team showed incredible empathy and understanding. They guided me through every step with patience and secured the best possible settlement for my family.",
      name: "Priya Sharma",
      designation: "IT Professional",
      src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    },
    {
      quote: "Facing criminal charges was the most stressful time of my life. The advocates at S.P. Singh & Associates fought tirelessly for my case and achieved a complete acquittal. Forever grateful!",
      name: "Amit Verma",
      designation: "Entrepreneur",
      src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    },
    {
      quote: "Their expertise in service matters helped me resolve a long-standing issue with my government job. The team's knowledge of administrative law is truly impressive.",
      name: "Sunita Gupta",
      designation: "Government Employee",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    },
    {
      quote: "I was impressed by their transparency and honest communication throughout my case. They kept me informed at every stage and delivered results beyond my expectations.",
      name: "Vikram Singh",
      designation: "Architect",
      src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    },
  ];

  const quickTestimonials = [
    {
      quote: "Excellent legal representation! They won my civil case with their strategic approach and dedication.",
      name: "Anita Desai",
      title: "Client",
    },
    {
      quote: "Professional, knowledgeable, and truly cares about their clients. Highly recommended for family law matters.",
      name: "Mohit Patel",
      title: "Client",
    },
    {
      quote: "Their expertise in property disputes is unmatched. Grateful for their support during a difficult time.",
      name: "Kavita Reddy",
      title: "Client",
    },
    {
      quote: "Transparent pricing, clear communication, and excellent results. The best law firm I've worked with.",
      name: "Deepak Malhotra",
      title: "Client",
    },
    {
      quote: "They handled my matrimonial case with sensitivity and professionalism. Thank you for everything!",
      name: "Neha Chopra",
      title: "Client",
    },
    {
      quote: "Outstanding service! They resolved my Board of Revenue matter efficiently and effectively.",
      name: "Suresh Yadav",
      title: "Client",
    },
  ];

  return (
    <div className="min-h-screen w-full bg-black/[0.96] antialiased bg-grid-white/[0.02] py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Quote className="w-10 h-10 text-blue-400" />
            <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              What Our Clients Say
            </h1>
          </div>
          <TextGenerateEffect
            words="Real Stories from Real People We've Helped"
            className="text-2xl md:text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-b from-neutral-50 to-neutral-400"
          />
          <p className="text-lg md:text-xl text-neutral-400 max-w-3xl mx-auto mt-6">
            Don't just take our word for it. Hear from the clients whose lives we've positively impacted 
            through dedicated legal representation and unwavering commitment to justice.
          </p>
        </div>

        {/* Star Rating */}
        <div className="flex items-center justify-center gap-2 mb-12">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <span className="text-2xl font-bold text-neutral-200 ml-2">5.0</span>
          <span className="text-neutral-400 ml-2">Based on 100+ reviews</span>
        </div>

        {/* Featured Testimonials - Animated Carousel */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-neutral-200 mb-12">
            Featured Client Stories
          </h2>
          <AnimatedTestimonials testimonials={featuredTestimonials} autoplay={true} />
        </div>

        {/* Quick Testimonials - Infinite Moving Cards */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-neutral-200 mb-12">
            More Client Feedback
          </h2>
          <InfiniteMovingCards
            items={quickTestimonials}
            direction="right"
            speed="slow"
            pauseOnHover={true}
          />
        </div>

        {/* Statistics Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-20">
          <div className="text-center p-8 rounded-2xl bg-neutral-900/50 border border-neutral-800 hover:border-blue-400 transition-all duration-300">
            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
              100%
            </div>
            <p className="text-neutral-400 text-lg">Client Satisfaction</p>
          </div>
          <div className="text-center p-8 rounded-2xl bg-neutral-900/50 border border-neutral-800 hover:border-purple-400 transition-all duration-300">
            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
              500+
            </div>
            <p className="text-neutral-400 text-lg">Happy Clients</p>
          </div>
          <div className="text-center p-8 rounded-2xl bg-neutral-900/50 border border-neutral-800 hover:border-blue-400 transition-all duration-300">
            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
              5.0
            </div>
            <p className="text-neutral-400 text-lg">Average Rating</p>
          </div>
          <div className="text-center p-8 rounded-2xl bg-neutral-900/50 border border-neutral-800 hover:border-purple-400 transition-all duration-300">
            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
              15+
            </div>
            <p className="text-neutral-400 text-lg">Years Trusted</p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="inline-block p-1 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500">
            <div className="bg-black rounded-2xl px-12 py-10">
              <h3 className="text-2xl md:text-4xl font-bold text-neutral-200 mb-4">
                Ready to Be Our Next Success Story?
              </h3>
              <p className="text-neutral-400 text-lg mb-8 max-w-2xl mx-auto">
                Join hundreds of satisfied clients who have trusted us with their legal matters. 
                Let us help you achieve the justice you deserve.
              </p>
              <button className="px-10 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-lg font-semibold hover:brightness-110 transition-all duration-200 shadow-lg hover:shadow-blue-500/50">
                Get Your Free Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientTestimonial;