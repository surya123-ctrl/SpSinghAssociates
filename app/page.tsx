import { Button } from '@/components/ui/button'
import React from 'react'
import HeroSection1 from './_components/HeroSection1'
import WhyChooseUs from './_components/WhyChooseUs'
import AboutOurFirm from './_components/AboutFirm'
import ClientTestimonial from './_components/ClientTestimonial'
import ContactUs from './_components/ContactUs'

const page = () => {

  return (
    <>
      <HeroSection1 />
      <AboutOurFirm />
      <WhyChooseUs />
      <ClientTestimonial />
      <ContactUs />
    </>

  )
}

export default page
