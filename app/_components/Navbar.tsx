"use client";
import React from "react";
import { FloatingDock } from "@/components/ui/floating-dock";
import { Home, Info, Briefcase, Star, Mail } from "lucide-react";

const NavbarItems = [
  { title: "Home", icon: <Home />, href: "#home" },
  { title: "About", icon: <Info />, href: "#about" },
  { title: "Practice Areas", icon: <Briefcase />, href: "#practice-areas" },
  { title: "Testimonials", icon: <Star />, href: "#testimonials" },
  { title: "Contact", icon: <Mail />, href: "#contact" },
];

const Navbar = () => {
  return (
    <div className="fixed bottom-8 left-0 right-0 z-50 flex items-center justify-center pointer-events-none">
      <div className="pointer-events-auto">
        <FloatingDock items={NavbarItems} />
      </div>
    </div>
  );
};

export default Navbar;
