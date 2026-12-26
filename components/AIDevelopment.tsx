"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import RiseOnScroll from "./ui/RiseOnScroll";
import { Spotlight } from "./ui/Spotlight";

const aiTools = [
  { name: "OpenAI Codex", src: "/ai-logos/openai-codex.svg" },
  { name: "Claude", src: "/ai-logos/claude.svg" },
  { name: "GitHub Copilot", src: "/ai-logos/github-copilot.svg" },
  { name: "Cursor", src: "/ai-logos/cursor.svg" },
  { name: "ChatGPT", src: "/ai-logos/chatgpt.svg" },
  { name: "Gemini", src: "/ai-logos/gemini.svg" },
  { name: "Perplexity", src: "/ai-logos/perplexity.svg" },
  { name: "v0", src: "/ai-logos/v0.svg" },
  { name: "Lovable", src: "/ai-logos/lovable.svg" },
];

const capabilities = [
  {
    id: "01",
    title: "Full Stack Development",
    description:
      "Building complete web applications with AI-assisted coding workflows.",
    className: "lg:col-span-3 md:col-span-3",
    showGrid: true,
    logos: [
      { name: "Claude", src: "/ai-logos/claude.svg" },
      { name: "Cursor", src: "/ai-logos/cursor.svg" },
      { name: "GitHub Copilot", src: "/ai-logos/github-copilot.svg" },
    ],
  },
  {
    id: "02",
    title: "Rapid Prototyping",
    description: "Transforming ideas into functional prototypes and MVPs.",
    className: "lg:col-span-2 md:col-span-3",
    showGrid: false,
    logos: [
      { name: "v0", src: "/ai-logos/v0.svg" },
      { name: "Lovable", src: "/ai-logos/lovable.svg" },
    ],
  },
  {
    id: "03",
    title: "Intelligent Debugging",
    description:
      "Identifying bugs, resolving issues and improving code quality.",
    className: "lg:col-span-2 md:col-span-3",
    showGrid: false,
    logos: [
      { name: "OpenAI Codex", src: "/ai-logos/openai-codex.svg" },
      { name: "Perplexity", src: "/ai-logos/perplexity.svg" },
    ],
  },
  {
    id: "04",
    title: "AI-Powered UI/UX",
    description:
      "Creating responsive interfaces and improving user experiences.",
    className: "lg:col-span-3 md:col-span-3",
    showGrid: true,
    logos: [
      { name: "v0", src: "/ai-logos/v0.svg" },
      { name: "Lovable", src: "/ai-logos/lovable.svg" },
      { name: "Gemini", src: "/ai-logos/gemini.svg" },
    ],
  },
  {
    id: "05",
    title: "Code Optimization",
    description:
      "Refactoring code and improving application performance.",
    className: "lg:col-span-2 md:col-span-3",
    showGrid: false,
    logos: [
      { name: "Cursor", src: "/ai-logos/cursor.svg" },
      { name: "Claude", src: "/ai-logos/claude.svg" },
    ],
  },
  {
    id: "06",
    title: "End-to-End Product Development",
    description:
      "Taking products from concept to production with AI-assisted workflows.",
    className: "lg:col-span-3 md:col-span-3",
    showGrid: true,
    logos: [
      { name: "ChatGPT", src: "/ai-logos/chatgpt.svg" },
      { name: "OpenAI Codex", src: "/ai-logos/openai-codex.svg" },
      { name: "Gemini", src: "/ai-logos/gemini.svg" },
    ],
  },
];

const AIDevelopment = () => {
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    setShouldAnimate(true);
  }, []);

  return (
    <section
      id="ai-development"
      className="relative w-full bg-black-100 text-white overflow-hidden px-5 sm:px-10 py-20"
      data-theme="dark"
      data-cursor="pointer"
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Spotlight />
      </div>

      <div className="relative z-[1] max-w-7xl mx-auto">
        {/* Heading — matches Grid.tsx */}
        <RiseOnScroll delay={0.2}>
          <h2 className="heading mt-10">
            Building Smarter{" "}
            <span className="text-purple">with AI</span>
          </h2>
        </RiseOnScroll>

        <RiseOnScroll delay={0.3}>
          <p className="mt-6 text-center text-sm sm:text-base lg:text-lg text-[#C1C2D3] max-w-3xl mx-auto leading-relaxed font-sans font-light">
            I leverage advanced AI tools to accelerate software development, solve complex engineering problems and transform ideas into scalable, production-ready digital products. My workflow combines human decision-making, technical knowledge and AI-powered development.
          </p>
        </RiseOnScroll>

        {/* Platform Logos Ticker — matches LogoTicker.tsx */}
        <div className="py-10 md:py-14 mt-4">
          <div className="text-white flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black,transparent)]">
            <motion.div
              className="flex gap-14 md:gap-20 flex-none pr-14 md:pr-20"
              animate={shouldAnimate ? { translateX: "-50%" } : { translateX: "0%" }}
              initial={{ translateX: "0%" }}
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: "linear",
                repeatType: "loop",
              }}
            >
              {[...aiTools, ...aiTools, ...aiTools, ...aiTools].map((tool, index) => (
                <div key={`${tool.name}-${index}`} className="group flex items-center gap-3.5 shrink-0">
                  <Image
                    src={tool.src}
                    alt={`${tool.name} logo`}
                    width={32}
                    height={32}
                    className="w-7 h-7 md:w-8 md:h-8 object-contain grayscale brightness-0 invert opacity-70 group-hover:grayscale-0 group-hover:brightness-100 group-hover:invert-0 group-hover:opacity-100 transition-all duration-300"
                  />
                  <span className="text-lg md:text-xl font-medium text-gray-300 group-hover:text-white whitespace-nowrap transition-colors duration-300">
                    {tool.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Capabilities Subheading */}
        <RiseOnScroll delay={0.2}>
          <h3 className="text-center font-bold text-2xl sm:text-3xl md:text-4xl text-white mt-4 mb-12">
            AI-Assisted Development{" "}
            <span className="text-purple">Capabilities</span>
          </h3>
        </RiseOnScroll>

        {/* Bento Grid — exact match to Grid.tsx / BentoGrid.tsx */}
        <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 gap-4 lg:gap-8 mx-auto pb-10">
          {capabilities.map((item, i) => (
            <div
              key={item.id}
              className={`relative overflow-hidden rounded-3xl border border-white/[0.1] group/bento hover:shadow-xl transition duration-200 flex flex-col justify-between min-h-[220px] lg:min-h-[240px] ${item.className}`}
              style={{
                background: "rgb(4,7,29)",
                backgroundColor:
                  "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
              }}
            >
              {item.showGrid && (
                <div className="pointer-events-none absolute right-0 bottom-0 w-72 h-72 opacity-50">
                  <Image
                    src="/grid.svg"
                    alt=""
                    width={400}
                    height={400}
                    className="object-cover object-center w-full h-full"
                  />
                </div>
              )}

              <RiseOnScroll delay={0.15 + i * 0.05}>
                <div className="group-hover/bento:translate-x-2 transition duration-200 relative z-10 flex flex-col justify-between h-full min-h-[220px] lg:min-h-[240px] p-6 lg:p-10">
                  <div className="space-y-3 max-w-md">
                    <span className="font-sans font-extralight text-xs lg:text-sm tracking-widest text-[#C1C2D3]/70">
                      {item.id}
                    </span>
                    <h4 className="font-sans text-xl lg:text-2xl font-bold text-white leading-snug">
                      {item.title}
                    </h4>
                    <p className="font-sans font-light text-sm lg:text-base text-[#C1C2D3] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Subtle real platform marks */}
                  <div className="flex items-center gap-4 pt-6">
                    {item.logos.map((logo) => (
                      <div
                        key={logo.name}
                        title={logo.name}
                        className="flex items-center gap-2 opacity-60 group-hover/bento:opacity-100 transition-opacity duration-300"
                      >
                        <Image
                          src={logo.src}
                          alt={`${logo.name} logo`}
                          width={20}
                          height={20}
                          className="w-5 h-5 object-contain"
                        />
                        <span className="hidden sm:inline font-sans text-xs text-[#C1C2D3]">
                          {logo.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </RiseOnScroll>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIDevelopment;
