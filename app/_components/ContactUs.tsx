"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send,
  CheckCircle2,
  AlertTriangle, // Added for a better error icon
  Loader2 // Added for a better loading icon
} from "lucide-react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    // Validate form
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.subject || !formData.message) {
      setError("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      // NOTE: This logic remains unchanged as requested.
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setError(data.message || "Failed to send message. Please try again.");
      }
    } catch (error) {
      setError("An error occurred. Please try again later.");
      console.error("Error sending email:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      details: [
        "S.P. Singh & Associates",
        "Chamber No. 76, Collectorate Campus, Kesarbagh",
        "Lucknow, Uttar Pradesh, 226001",
      ],
    },
    {
      icon: Phone,
      title: "Call Us",
      details: [
        "+91 94536 43985",
        "+91 98391 00754",
        "+91 70819 43985",
        "Mon - Sat: 9:00 AM - 6:00 PM",
      ],
    },
    {
      icon: Mail,
      title: "Email Us",
      details: [
        "spsinghassociates0006@gmail.com",
        "We reply within 24 hours",
      ],
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: [
        "Monday - Friday: 9:00 AM - 7:00 PM",
        "Saturday: 10:00 AM - 4:00 PM",
        "Sunday: Closed",
      ],
    },
  ];

  const practiceAreas = [
    "Civil Law",
    "Criminal Defense",
    "Family Matters",
    "Service Matters",
    "Matrimonial Matters",
    "Board of Revenue",
    "Property Disputes",
    "Other",
  ];

  // Enhanced Input/Textarea classes
  const inputClass = "bg-neutral-800 border-neutral-700 text-neutral-200 placeholder:text-neutral-500 transition duration-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-500/50 hover:border-blue-600";
  const selectClass = "w-full bg-neutral-800 border border-neutral-700 text-neutral-200 rounded-md px-3 py-2.5 appearance-none focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-500/50 transition duration-300 hover:border-blue-600";


  return (
    <div className="min-h-screen w-full bg-black/[0.96] antialiased bg-grid-white/[0.02] py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 mb-6">
            Get In Touch
          </h1>
          <TextGenerateEffect
            words="We're Here to Help You Navigate Your Legal Journey"
            className="text-2xl md:text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-b from-neutral-50 to-neutral-400"
          />
          <p className="text-lg md:text-xl text-neutral-400 max-w-3xl mx-auto mt-6">
            Have a legal question or need consultation? Reach out to us and our experienced team 
            will get back to you promptly.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {contactInfo.map((info, idx) => (
            <BackgroundGradient
              key={idx}
              className="rounded-[22px] p-1 bg-white dark:bg-zinc-900"
            >
              <div className="rounded-[20px] p-6 bg-black h-full flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mb-4 shadow-lg shadow-blue-500/30">
                  <info.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-neutral-200 mb-3">
                  {info.title}
                </h3>
                {info.details.map((detail, i) => (
                  <p key={i} className="text-neutral-400 text-sm mb-1">
                    {detail}
                  </p>
                ))}
              </div>
            </BackgroundGradient>
          ))}
        </div>

        {/* Main Contact Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="order-2 lg:order-1">
            <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-8 shadow-xl">
              <h2 className="text-3xl font-bold text-neutral-200 mb-6 border-b border-neutral-700/50 pb-3">
                Send Us a Message
              </h2>
              
              {submitted && (
                <div className="mb-6 p-4 bg-green-900/30 border border-green-600 rounded-xl flex items-center gap-3 animate-pulse-once">
                  <CheckCircle2 className="w-6 h-6 text-green-400" />
                  <p className="text-green-300 font-medium">Message sent successfully! We'll get back to you soon.</p>
                </div>
              )}
              
              {error && (
                <div className="mb-6 p-4 bg-red-900/30 border border-red-600 rounded-xl flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6 text-red-400" />
                  <p className="text-red-300 font-medium">{error}</p>
                </div>
              )}

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="text-neutral-300 mb-2 block">
                      First Name *
                    </Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleChange("firstName", e.target.value)}
                      className={inputClass} // Applied enhanced class
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="text-neutral-300 mb-2 block">
                      Last Name *
                    </Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleChange("lastName", e.target.value)}
                      className={inputClass} // Applied enhanced class
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email" className="text-neutral-300 mb-2 block">
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    placeholder="john.doe@example.com"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className={inputClass} // Applied enhanced class
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-neutral-300 mb-2 block">
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    placeholder="+91 98765 43210"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className={inputClass} // Applied enhanced class
                  />
                </div>

                <div className="relative">
                  <Label htmlFor="subject" className="text-neutral-300 mb-2 block">
                    Subject / Practice Area *
                  </Label>
                  <select
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    className={selectClass} // Applied enhanced class
                  >
                    <option value="">Select a practice area</option>
                    {practiceAreas.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                  {/* Custom Chevron icon to make the select look better */}
                  <div className="pointer-events-none absolute inset-y-0 right-0 top-7 flex items-center px-2 text-neutral-400">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>

                <div>
                  <Label htmlFor="message" className="text-neutral-300 mb-2 block">
                    Your Message *
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your legal matter..."
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    rows={5}
                    className={`${inputClass} resize-none`} // Applied enhanced class
                  />
                </div>

                {/* Submission Button with Loading State */}
                <HoverBorderGradient
                  containerClassName="rounded-full w-full"
                  as="button"
                  onClick={handleSubmit}
                //   disabled={isSubmitting} // Disable during submission
                  className="w-full flex items-center justify-center space-x-2 px-8 py-3 transition duration-300"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </HoverBorderGradient>
              </div>
            </div>
          </div>

          {/* Map & Additional Info */}
          <div className="order-1 lg:order-2 space-y-6">
            {/* Map Placeholder */}
            <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl overflow-hidden h-[400px] shadow-2xl">
              <iframe
                // Using a more dynamic map placeholder, you might want to replace this with a real embed in production
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14232.062089475458!2d80.93049537965902!3d26.890695123992224!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd0a1378d467%3A0x33e6642d99c43d78!2sCivil%20Lines%2C%20Lucknow%2C%20Uttar%20Pradesh%20226001!5e0!3m2!1sen!2sin!4v1678886400000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition duration-500" // Added hover effect
              ></iframe>
            </div>

            {/* Why Contact Us */}
            <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-8 shadow-md">
              <h3 className="text-2xl font-bold text-neutral-200 mb-4 border-b border-neutral-700/50 pb-2">
                Why Contact Us?
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  <span className="text-neutral-400">
                    <strong className="text-neutral-200">Free initial consultation</strong> to understand your case
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  <span className="text-neutral-400">
                    <strong className="text-neutral-200">Quick response</strong> within 24 hours
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  <span className="text-neutral-400">
                    <strong className="text-neutral-200">Confidential and secure</strong> communication
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  <span className="text-neutral-400">
                    <strong className="text-neutral-200">Transparent pricing</strong> with no hidden fees
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                  <span className="text-neutral-400">
                    <strong className="text-neutral-200">Experienced advocates</strong> ready to help
                  </span>
                </li>
              </ul>
            </div>

            {/* Emergency Contact */}
            <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-700/70 rounded-2xl p-6 shadow-xl shadow-blue-900/20">
              <h3 className="text-xl font-bold text-neutral-200 mb-2">
                Need Urgent Legal Assistance?
              </h3>
              <p className="text-neutral-400 mb-4">
                For emergency legal matters, call us directly:
              </p>
              <a 
                href="tel:+919876543210"
                className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 hover:brightness-125 transition duration-300"
              >
                +91 94536 43985
              </a>
              <p className="text-neutral-500 text-sm mt-2">
                Available <strong className="text-neutral-400">24/7</strong> for urgent matters
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;