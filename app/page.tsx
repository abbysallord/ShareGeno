"use client";

import React, { useState } from "react";
import ParticleBackground from "@/components/ParticleBackground";
import {
  Navbar,
  NavBody,
  NavItems,
  NavbarButton,
  MobileNav,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { Button } from "@/components/ui/stateful-button";
import GradualBlur from "@/components/GradualBlur";
import Image from "next/image";
import { IconX, IconMenu2 } from "@tabler/icons-react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", link: "#" },
    { name: "Services", link: "#services" },
    { name: "Pricing", link: "#pricing" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden font-sans text-neutral-800 dark:text-neutral-200 flex flex-col">
      {/* Background */}
      <ParticleBackground />

      {/* Navbar - Desktop */}
      <div className="relative w-full pt-8 px-8">
        <Navbar className="top-8 max-w-[95rem] mx-auto">
          <NavBody>
            {/* Logo */}
            <a
              href="#"
              className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-sm font-normal text-black"
            >
              <div className="h-6 w-6 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                S
              </div>
              <span className="font-medium text-black dark:text-white">
                ShareGeno
              </span>
            </a>

            {/* Nav Items */}
            <div className="flex-1 mx-auto flex justify-center">
              <NavItems items={navItems} />
            </div>

            {/* Right Side Button */}
            <NavbarButton href="#get-started" variant="dark">
              Get Started
            </NavbarButton>
          </NavBody>

          {/* Mobile Nav */}
          <MobileNav>
            <MobileNavHeader>
              <a
                href="#"
                className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-sm font-normal text-black"
              >
                <div className="h-6 w-6 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                  S
                </div>
                <span className="font-medium text-black dark:text-white">
                  ShareGeno
                </span>
              </a>
              <MobileNavToggle
                isOpen={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              />
            </MobileNavHeader>
            <MobileNavMenu
              isOpen={mobileMenuOpen}
              onClose={() => setMobileMenuOpen(false)}
            >
              {navItems.map((item, idx) => (
                <a
                  key={idx}
                  href={item.link}
                  className="block px-4 py-2 text-sm text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-md"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="w-full px-4 pt-2">
                <NavbarButton href="#get-started" variant="dark" className="w-full">
                  Get Started
                </NavbarButton>
              </div>
            </MobileNavMenu>
          </MobileNav>
        </Navbar>
      </div>

      {/* Hero Content */}
      <section className="relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between min-h-[85vh] px-4 sm:px-12 w-full max-w-[1920px] mx-auto pt-32 lg:pt-0 gap-16 lg:gap-32">

        {/* Left Column: Text & Buttons */}
        <div className="flex-1 flex flex-col items-start text-left space-y-10 pl-4 lg:pl-16 xl:pl-32 max-w-3xl">
          <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[0.95] -ml-1">
            Food waste <br />
            <span className="text-green-600">solved.</span>
          </h1>
          <p className="text-2xl text-neutral-600 dark:text-neutral-400 font-medium max-w-xl leading-relaxed">
            Minimizing waste, maximizing impact. <br /> Just share.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto pt-4">
            <Button
              className="bg-neutral-900 text-white hover:bg-neutral-800 h-14 w-48 text-lg"
            >
              Get Started
            </Button>
            <Button
              className="bg-white text-neutral-800 border border-neutral-200 hover:bg-neutral-50 h-14 w-48 text-lg"
            >
              Learn more
            </Button>
          </div>
        </div>

        {/* Right Column: Image */}
        <div className="flex-[1.5] w-full relative flex justify-end">
          <div className="relative aspect-[16/10] w-full rounded-l-[3rem] overflow-hidden shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-700 ease-out origin-right">
            <Image
              src="/hungry_children.jpg"
              alt="Hungry Children"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Gradual Blur at the bottom */}
      <div className="absolute bottom-0 left-0 w-full z-20 pointer-events-none">
        <GradualBlur position="bottom" height="12rem" />
      </div>

    </main>
  );
}
