import { Button } from "@/components/ui/button";
import React from "react";
import HeroSection1 from "./_components/HeroSection1";
import WhyChooseUs from "./_components/WhyChooseUs";
import AboutOurFirm from "./_components/AboutFirm";
import ClientTestimonial from "./_components/ClientTestimonial";
import ContactUs from "./_components/ContactUs";

const page = () => {
  return (
    <>
      <section id="home">
        <HeroSection1 />
      </section>
      <section id="about">
        <AboutOurFirm />
      </section>
      <section id="practice-areas">
        <WhyChooseUs />
      </section>
      <section id="testimonials">
        <ClientTestimonial />
      </section>
      <section id="contact">
        <ContactUs />
      </section>
    </>
  );
};

export default page;
