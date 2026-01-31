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

import Link from "next/link";
import { ExpandableCards } from "@/components/ExpandableCards";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", link: "/" },
    { name: "Services", link: "#features" },
    { name: "Contact", link: "#" },
  ];

  const cards = [
    {
      title: "Donate Surplus Food",
      src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1000&auto=format&fit=crop",
      description: "Businesses and individuals can list surplus food easily with AI-powered details.",
      ctaText: "Start Donating",
      ctaLink: "/login",
      content: () => (
        <p>
          Donating surplus food has never been easier. With ShareGeno, you can simply take a photo of your surplus food,
          and our AI will automatically fill in the details like food type, quantity estimation, and shelf life. <br /> <br />
          Whether you are a restaurant with excess inventory or an individual with extra meals, your contribution can make a huge difference.
          Track your impact with real-time metrics on meals provided and CO2 emissions saved.
        </p>
      ),
    },
    {
      title: "NGOs Claim Food",
      src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1000&auto=format&fit=crop",
      description: "Verified NGOs can browse available listings and claim food for their communities.",
      ctaText: "For NGOs",
      ctaLink: "/login",
      content: () => (
        <p>
          Verified NGOs get real-time feed access to available food donations in their vicinity. <br /> <br />
          Our platform ensures that food safety standards are met. NGOs can claim donations with a single click,
          generating a digital receipt and tracking the entire delivery process. This ensures transparency and efficiency in food distribution.
        </p>
      ),
    },
    {
      title: "Volunteer Delivery",
      src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=1000&auto=format&fit=crop",
      description: "Volunteers facilitate the transport, ensuring food reaches those in need swiftly.",
      ctaText: "Volunteer Now",
      ctaLink: "/login",
      content: () => (
        <p>
          Volunteers are the backbone of our operation. By signing up, you can accept delivery tasks that fit your schedule. <br /> <br />
          Pick up claimed food from donors and deliver it to NGOs. Earn recognition on our leaderboard and receive digital badges for your community service.
          Every delivery brings us one step closer to a hunger-free world.
        </p>
      ),
    },
  ];

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden font-sans text-neutral-800 dark:text-neutral-200 flex flex-col">
      {/* Background moved to layout */}

      {/* Navbar - Fixed */}
      <div className="fixed top-0 left-0 right-0 z-50 pt-4 px-4 sm:px-8 w-full">
        <Navbar className="max-w-[95rem] mx-auto">
          <NavBody>
            {/* Logo */}
            <Link
              href="/"
              className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-sm font-normal text-black"
            >
              <div className="h-6 w-6 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                S
              </div>
              <span className="font-medium text-black dark:text-white">
                ShareGeno
              </span>
            </Link>

            {/* Nav Items */}
            <div className="flex-1 mx-auto flex justify-center">
              <NavItems items={navItems} />
            </div>

            {/* Right Side Button */}
            <Link href="/login">
              <NavbarButton as="div">
                Get Started
              </NavbarButton>
            </Link>
          </NavBody>

          {/* Mobile Nav */}
          <MobileNav>
            <MobileNavHeader>
              <Link
                href="/"
                className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 text-sm font-normal text-black"
              >
                <div className="h-6 w-6 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                  S
                </div>
                <span className="font-medium text-black dark:text-white">
                  ShareGeno
                </span>
              </Link>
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
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <NavbarButton as="div" variant="dark" className="w-full">
                    Get Started
                  </NavbarButton>
                </Link>
              </div>
            </MobileNavMenu>
          </MobileNav>
        </Navbar>
      </div>

      {/* Hero Content */}
      <section className="relative z-10 flex flex-col-reverse lg:flex-row items-center justify-between min-h-screen px-4 sm:px-12 w-full max-w-[1920px] mx-auto pt-20 lg:pt-0 gap-16 lg:gap-32">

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
            <Link href="/login">
              <Button
                className="bg-neutral-900 text-white hover:bg-neutral-800 h-14 w-48 text-lg border border-transparent"
              >
                Get Started
              </Button>
            </Link>
            <Link href="#features">
              <Button
                className="bg-white text-neutral-800 border border-neutral-200 hover:bg-neutral-50 h-14 w-48 text-lg"
              >
                Learn more
              </Button>
            </Link>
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

      {/* Features Section */}
      <section id="features" className="relative z-20 py-20 px-4 w-full min-h-screen flex flex-col justify-center">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-neutral-900 dark:text-white">How It Works</h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-300">Connect, Collaborate, and Contribute to a hunger-free world.</p>
        </div>
        <ExpandableCards cards={cards} />
      </section>

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Gradual Blur at the bottom */}
      <div className="fixed bottom-0 left-0 w-full z-10 pointer-events-none">
        <GradualBlur position="bottom" height="4rem" />
      </div>

    </main>
  );
}
