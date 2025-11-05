"use client";
import React from "react";
import { Timeline } from "@/components/ui/timeline";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import Image from "next/image";
import {
  Scale,
  Users,
  Award,
  Target,
  Eye,
  Heart,
  Building2,
  TrendingUp,
  Mail,
  Phone,
} from "lucide-react";
import Link from "next/link";

const AboutOurFirm = () => {
  const timelineData = [
    {
      title: "2005",
      content: (
        <div>
          <h3 className="text-neutral-200 text-xl md:text-2xl font-bold mb-4">
            Foundation & Beginning
          </h3>
          <p className="text-neutral-400 text-base md:text-lg mb-4">
            S.P. Singh & Associates was established with a vision to provide
            exceptional legal services rooted in integrity and dedication.
            Starting with a small team, we focused on building strong client
            relationships.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-neutral-900 p-4 rounded-lg border border-neutral-800">
              <Building2 className="w-8 h-8 text-blue-400 mb-2" />
              <p className="text-neutral-400 text-sm">
                Established Office in Lucknow
              </p>
            </div>
            <div className="bg-neutral-900 p-4 rounded-lg border border-neutral-800">
              <Users className="w-8 h-8 text-purple-400 mb-2" />
              <p className="text-neutral-400 text-sm">
                Initial Team of 3 Advocates
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2012-2015",
      content: (
        <div>
          <h3 className="text-neutral-200 text-xl md:text-2xl font-bold mb-4">
            Growth & Expansion
          </h3>
          <p className="text-neutral-400 text-base md:text-lg mb-4">
            Expanded our practice areas to include criminal defense, family law,
            and service matters. Won several landmark cases that established our
            reputation in the legal community.
          </p>
          <div className="bg-neutral-900 p-6 rounded-lg border border-neutral-800">
            <Award className="w-10 h-10 text-yellow-400 mb-3" />
            <p className="text-neutral-200 font-semibold mb-2">
              Notable Achievement
            </p>
            <p className="text-neutral-400 text-sm">
              Successfully represented over 100+ clients with a 95% success rate
              in civil litigation.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "2016-2020",
      content: (
        <div>
          <h3 className="text-neutral-200 text-xl md:text-2xl font-bold mb-4">
            Recognition & Excellence
          </h3>
          <p className="text-neutral-400 text-base md:text-lg mb-4">
            Recognized as one of the leading law firms in Uttar Pradesh.
            Expanded our expertise in Board of Revenue matters and matrimonial
            cases.
          </p>
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 p-6 rounded-lg border border-blue-800/50">
              <TrendingUp className="w-10 h-10 text-blue-400 mb-3" />
              <p className="text-neutral-200 font-semibold mb-2">
                500+ Cases Won
              </p>
              <p className="text-neutral-400 text-sm">
                Achieved milestone of successfully resolving 500+ legal matters
                across various domains.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "2021-Present",
      content: (
        <div>
          <h3 className="text-neutral-200 text-xl md:text-2xl font-bold mb-4">
            Leading Excellence
          </h3>
          <p className="text-neutral-400 text-base md:text-lg mb-4">
            Today, we stand as a trusted name in legal representation with a
            team of experienced advocates dedicated to serving our clients with
            integrity and excellence.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-neutral-900 p-4 rounded-lg border border-neutral-800">
              <Users className="w-8 h-8 text-blue-400 mb-2" />
              <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-1">
                15+
              </p>
              <p className="text-neutral-400 text-sm">Years Experience</p>
            </div>
            <div className="bg-neutral-900 p-4 rounded-lg border border-neutral-800">
              <Award className="w-8 h-8 text-purple-400 mb-2" />
              <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-1">
                100%
              </p>
              <p className="text-neutral-400 text-sm">Client Satisfaction</p>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const teamMembers = [
    {
      name: "Shashendra Pratap Singh",
      designation: "Advocate, Senior Executive, LBA",
      expertise: "Civil Law, Criminal Defense, Property Disputes",
      experience: "23+ Years",
      description:
        "With over 22 years of experience in civil and criminal law, I am committed to providing exceptional legal representation. My approach combines thorough legal knowledge with compassionate client service.",
      image: "/Shashendra.jpg",
    },
    {
      name: "Mohd. Hidayat Ullah Ansari",
      designation: "Advocate",
      expertise: "Civil, Revenue & Service etc.",
      experience: "23+ Years",
      description:
        "Specializing in family law and matrimonial matters, I ensure that every client receives personalized attention and strategic legal solutions tailored to their unique situation.",
      image:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    },
    {
      name: "Arya Pratap Singh",
      designation: "Advocate",
      expertise: "Criminal Defense, Litigation, Court Representation",
      experience: "1+ Years",
      description:
        "My expertise in criminal defense has helped numerous clients navigate complex legal challenges. I believe in fighting vigorously for justice while maintaining the highest ethical standards.",
      image: "/Arya.jpg",
    },
  ];

  const coreValues = [
    {
      icon: Scale,
      title: "Justice",
      description:
        "We are dedicated to upholding justice and ensuring fair representation for all our clients.",
    },
    {
      icon: Eye,
      title: "Vision",
      description:
        "To be the most trusted legal firm known for excellence, integrity, and client satisfaction.",
    },
    {
      icon: Target,
      title: "Mission",
      description:
        "Providing comprehensive legal solutions that protect our clients' rights and interests.",
    },
    {
      icon: Heart,
      title: "Values",
      description:
        "Integrity, excellence, compassion, and unwavering commitment to our clients.",
    },
  ];

  return (
    <div className="min-h-screen w-full bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-20 pb-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Scale className="w-12 h-12 text-blue-400" />
            <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              About Our Firm
            </h1>
          </div>
          <TextGenerateEffect
            words="Building Trust Through Legal Excellence Since 2005"
            className="text-2xl md:text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-b from-neutral-50 to-neutral-400"
          />
          <p className="text-lg md:text-xl text-neutral-400 max-w-6xl mx-auto mt-6">
            Welcome to <b>S.P. Singh & Associates</b>, a distinguished and
            forward-thinking firm committed to providing exceptional
            professional services. Established in <b>2005</b> by{" "}
            <b>Mr. Shashendra Pratap Singh</b> we have built a reputation for
            integrity, deep expertise, client-centric solutions and delivering
            measurable value to our clients. Our mission is simple with our
            clients to navigate complex challenges and achieve their strategic
            goals. We believe in providing personalized, high-quality, and
            results-driven service that goes beyond conventional expectations.{" "}
            <b>S.P. Singh & Associates</b> is a premier law firm dedicated to
            providing exceptional legal services with integrity, expertise, and
            unwavering commitment to our clients' success.
          </p>
        </div>

        {/* Core Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {coreValues.map((value, idx) => (
            <BackgroundGradient
              key={idx}
              className="rounded-[22px] p-1 bg-white dark:bg-zinc-900"
            >
              <div className="rounded-[20px] p-6 bg-black h-full flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-neutral-200 mb-2">
                  {value.title}
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            </BackgroundGradient>
          ))}
        </div>
      </div>

      {/* Timeline Section */}
      <div className="w-full">
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-neutral-200 mb-4">
            Our Journey
          </h2>
          <p className="text-center text-neutral-400 text-lg mb-12">
            A legacy of legal excellence spanning over 15 years
          </p>
        </div>
        <Timeline data={timelineData} />
      </div>

      {/* Team Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-20">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-neutral-200 mb-4">
          Meet Our Team
        </h2>
        <p className="text-center text-neutral-400 text-lg mb-12">
          Experienced advocates dedicated to your legal success
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, idx) => (
            <CardContainer key={idx} className="inter-var">
              <CardBody className="bg-neutral-900 relative group/card border-neutral-800 border w-full h-auto rounded-xl p-6">
                <CardItem translateZ="50" className="w-full">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={500} // required: specify or dynamically pass width
                    height={300} // required: specify or dynamically pass height
                    className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                  />
                </CardItem>
                <CardItem translateZ="60" className="text-2xl font-bold mt-4">
                  {member.name}
                </CardItem>
                <CardItem
                  as="p"
                  translateZ="50"
                  className="text-blue-400 font-semibold mt-1"
                >
                  {member.designation}
                </CardItem>
                <CardItem as="p" translateZ="40" className="mt-2">
                  <span className="font-semibold">Expertise:</span>{" "}
                  {member.expertise}
                </CardItem>
                <CardItem
                  as="p"
                  translateZ="40"
                  className="text-neutral-500 mt-1"
                >
                  <span className="font-semibold">Experience:</span>{" "}
                  {member.experience}
                </CardItem>
                <CardItem
                  as="p"
                  translateZ="40"
                  className="mt-3 leading-relaxed"
                >
                  {member.description}
                </CardItem>
              </CardBody>
            </CardContainer>
          ))}
        </div>
      </div>

      {/* Statistics Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="text-center p-8 rounded-2xl bg-neutral-900/50 border border-neutral-800">
            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
              20+
            </div>
            <p className="text-neutral-400 text-lg">Years of Excellence</p>
          </div>
          <div className="text-center p-8 rounded-2xl bg-neutral-900/50 border border-neutral-800">
            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
              500+
            </div>
            <p className="text-neutral-400 text-lg">Cases Successfully Won</p>
          </div>
          <div className="text-center p-8 rounded-2xl bg-neutral-900/50 border border-neutral-800">
            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
              1000+
            </div>
            <p className="text-neutral-400 text-lg">Satisfied Clients</p>
          </div>
          <div className="text-center p-8 rounded-2xl bg-neutral-900/50 border border-neutral-800">
            <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
              100%
            </div>
            <p className="text-neutral-400 text-lg">Client Satisfaction</p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-20">
        <div className="text-center">
          <div className="inline-block p-1 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500">
            <div className="bg-black rounded-2xl px-12 py-10">
              <h3 className="text-2xl md:text-4xl font-bold text-neutral-200 mb-4">
                Ready to Work With Us?
              </h3>
              <p className="text-neutral-400 text-lg mb-8 max-w-2xl mx-auto">
                Experience the difference of working with a law firm that truly
                cares about your legal needs and is committed to achieving the
                best possible outcomes.
              </p>
              <Link
                href="#contact"
                className="px-10 py-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-lg font-semibold hover:brightness-110 transition-all duration-200 shadow-lg hover:shadow-blue-500/50"
              >
                Schedule a Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutOurFirm;
