"use client";
import React from "react";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";
import { 
  Award, 
  Clock, 
  Heart, 
  Shield, 
  Users, 
  TrendingUp,
  Scale,
  FileCheck
} from "lucide-react";

const WhyChooseUs = () => {
  const mainFeatures = [
    {
      icon: Shield,
      title: "Integrity",
      description: "We uphold the highest ethical standards in every case we handle, ensuring trust and transparency with our clients.",
    },
    {
      icon: Scale,
      title: "Excellence",
      description: "Our commitment to excellence drives us to deliver superior legal services and exceptional results every time.",
    },
    {
      icon: Heart,
      title: "Compassion",
      description: "We understand the emotional challenges of legal matters and provide empathetic support throughout your journey.",
    },
    {
      icon: Award,
      title: "Proven Track Record",
      description: "Over 15 years of successful legal representation with 500+ cases won across various practice areas.",
    },
  ];

  const carouselFeatures = [
    {
      category: "Client Focus",
      title: "Client-Centric Approach",
      src: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&h=600&fit=crop",
      content: (
        <div className="p-8 text-center bg-neutral-900 rounded-3xl h-full flex flex-col items-center justify-center">
          <Users className="w-20 h-20 mx-auto mb-6 text-blue-400" />
          <h3 className="text-2xl font-bold text-neutral-200 mb-4">Client-Centric Approach</h3>
          <p className="text-neutral-400 text-lg">
            Your needs come first. We provide personalized attention and tailored legal strategies for every case.
          </p>
        </div>
      ),
    },
    {
      category: "Always Here",
      title: "24/7 Availability",
      src: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop",
      content: (
        <div className="p-8 text-center bg-neutral-900 rounded-3xl h-full flex flex-col items-center justify-center">
          <Clock className="w-20 h-20 mx-auto mb-6 text-purple-400" />
          <h3 className="text-2xl font-bold text-neutral-200 mb-4">24/7 Availability</h3>
          <p className="text-neutral-400 text-lg">
            Legal emergencies don't wait. We're available round the clock to address your urgent legal matters.
          </p>
        </div>
      ),
    },
    {
      category: "Transparency",
      title: "Transparent Process",
      src: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=600&fit=crop",
      content: (
        <div className="p-8 text-center bg-neutral-900 rounded-3xl h-full flex flex-col items-center justify-center">
          <FileCheck className="w-20 h-20 mx-auto mb-6 text-blue-400" />
          <h3 className="text-2xl font-bold text-neutral-200 mb-4">Transparent Process</h3>
          <p className="text-neutral-400 text-lg">
            Clear communication and honest advice throughout your legal journey with no hidden costs.
          </p>
        </div>
      ),
    },
    {
      category: "Results Driven",
      title: "High Success Rate",
      src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
      content: (
        <div className="p-8 text-center bg-neutral-900 rounded-3xl h-full flex flex-col items-center justify-center">
          <TrendingUp className="w-20 h-20 mx-auto mb-6 text-purple-400" />
          <h3 className="text-2xl font-bold text-neutral-200 mb-4">High Success Rate</h3>
          <p className="text-neutral-400 text-lg">
            Our strategic approach and attention to detail result in favorable outcomes for our clients.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen w-full bg-black/[0.96] antialiased bg-grid-white/[0.02] py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 mb-4">
            Why Choose Us
          </h2>
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto">
            Experience the difference of working with a law firm that truly cares about your success
          </p>
        </div>

        {/* Main Features Grid with Background Gradient */}
        <div className="mb-20">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-neutral-200 mb-12">
            What Sets Us Apart
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mainFeatures.map((feature, idx) => (
              <BackgroundGradient
                key={idx}
                className="rounded-[22px] p-1 bg-white dark:bg-zinc-900"
              >
                <div className="rounded-[20px] p-6 bg-black h-full flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mb-4">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-neutral-200 mb-3">
                    {feature.title}
                  </h4>
                  <p className="text-neutral-400 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </div>
              </BackgroundGradient>
            ))}
          </div>
        </div>

        {/* Carousel Features */}
        <div className="mb-20">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-neutral-200 mb-12">
            More Reasons to Choose Us
          </h3>
          <Carousel items={carouselFeatures.map((feature, index) => (
            <Card key={feature.category} card={feature} index={index} />
          ))} />
        </div>

        {/* Statistics with 3D Cards */}
        <div className="mt-20">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-neutral-200 mb-12">
            Our Achievement
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CardContainer className="inter-var">
              <CardBody className="bg-neutral-900 relative group/card border-neutral-800 border w-full h-auto rounded-xl p-6">
                <CardItem
                  translateZ="50"
                  className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 text-center w-full"
                >
                  15+
                </CardItem>
                <CardItem
                  as="p"
                  translateZ="60"
                  className="text-neutral-400 text-center mt-2 text-lg"
                >
                  Years of Excellence
                </CardItem>
                <CardItem
                  translateZ="40"
                  className="text-neutral-500 text-sm text-center mt-2"
                >
                  Serving clients with dedication since 2009
                </CardItem>
              </CardBody>
            </CardContainer>

            <CardContainer className="inter-var">
              <CardBody className="bg-neutral-900 relative group/card border-neutral-800 border w-full h-auto rounded-xl p-6">
                <CardItem
                  translateZ="50"
                  className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 text-center w-full"
                >
                  500+
                </CardItem>
                <CardItem
                  as="p"
                  translateZ="60"
                  className="text-neutral-400 text-center mt-2 text-lg"
                >
                  Cases Successfully Won
                </CardItem>
                <CardItem
                  translateZ="40"
                  className="text-neutral-500 text-sm text-center mt-2"
                >
                  Proven success across multiple domains
                </CardItem>
              </CardBody>
            </CardContainer>

            <CardContainer className="inter-var">
              <CardBody className="bg-neutral-900 relative group/card border-neutral-800 border w-full h-auto rounded-xl p-6">
                <CardItem
                  translateZ="50"
                  className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 text-center w-full"
                >
                  100%
                </CardItem>
                <CardItem
                  as="p"
                  translateZ="60"
                  className="text-neutral-400 text-center mt-2 text-lg"
                >
                  Client Satisfaction
                </CardItem>
                <CardItem
                  translateZ="40"
                  className="text-neutral-500 text-sm text-center mt-2"
                >
                  Committed to exceeding expectations
                </CardItem>
              </CardBody>
            </CardContainer>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <div className="inline-block p-1 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500">
            <div className="bg-black rounded-2xl px-12 py-8">
              <h3 className="text-2xl md:text-3xl font-bold text-neutral-200 mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-neutral-400 mb-6 max-w-xl mx-auto">
                Schedule a consultation with our expert legal team today and take the first step towards resolving your legal matters.
              </p>
              <button className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:brightness-110 transition-all duration-200 shadow-lg hover:shadow-blue-500/50">
                Book Your Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;