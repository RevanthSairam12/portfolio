"use client";

import React from "react";
import {
  Bot,
  Bug,
  Code2,
  Gauge,
  Heart,
  Layers,
  MessageSquare,
  MousePointer2,
  Palette,
  Rocket,
  Search,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import RiseOnScroll from "./ui/RiseOnScroll";
import { Spotlight } from "./ui/Spotlight";

const aiTools = [
  {
    name: "OpenAI Codex",
    icon: Terminal,
    accent: "from-emerald-500/20 to-teal-500/10 text-emerald-300 border-emerald-500/25",
  },
  {
    name: "Claude",
    icon: Bot,
    accent: "from-amber-500/20 to-orange-500/10 text-amber-300 border-amber-500/25",
  },
  {
    name: "GitHub Copilot",
    icon: Code2,
    accent: "from-sky-500/20 to-indigo-500/10 text-sky-300 border-sky-500/25",
  },
  {
    name: "Cursor",
    icon: MousePointer2,
    accent: "from-violet-500/20 to-purple-500/10 text-purple border-purple/30",
  },
  {
    name: "ChatGPT",
    icon: MessageSquare,
    accent: "from-teal-500/20 to-emerald-500/10 text-teal-300 border-teal-500/25",
  },
  {
    name: "Gemini",
    icon: Sparkles,
    accent: "from-blue-500/20 to-violet-500/10 text-blue-300 border-blue-500/25",
  },
  {
    name: "Perplexity",
    icon: Search,
    accent: "from-cyan-500/20 to-sky-500/10 text-cyan-300 border-cyan-500/25",
  },
  {
    name: "v0",
    icon: Layers,
    accent: "from-zinc-400/20 to-slate-500/10 text-white-800 border-white/20",
  },
  {
    name: "Lovable",
    icon: Heart,
    accent: "from-pink-500/20 to-rose-500/10 text-pink-300 border-pink-500/25",
  },
];

const capabilities = [
  {
    title: "Full Stack Development",
    description:
      "Building complete web applications with AI-assisted coding workflows.",
    icon: Code2,
  },
  {
    title: "Rapid Prototyping",
    description:
      "Transforming ideas into functional prototypes and MVPs.",
    icon: Zap,
  },
  {
    title: "Intelligent Debugging",
    description:
      "Identifying bugs, resolving issues and improving code quality.",
    icon: Bug,
  },
  {
    title: "AI-Powered UI/UX",
    description:
      "Creating responsive interfaces and improving user experiences.",
    icon: Palette,
  },
  {
    title: "Code Optimization",
    description:
      "Refactoring code and improving application performance.",
    icon: Gauge,
  },
  {
    title: "End-to-End Product Development",
    description:
      "Taking products from concept to production with AI-assisted workflows.",
    icon: Rocket,
  },
];

const AIDevelopment = () => {
  return (
    <section
      id="ai-development"
      className="relative w-full bg-black-100 text-white overflow-hidden py-24 sm:py-32 px-5 sm:px-10"
      data-theme="dark"
      data-cursor="pointer"
    >
      {/* Subtle Grid Background matching dark sections */}
      <div className="pointer-events-none absolute inset-0 bg-grid-white/[0.03] [mask-image:radial-gradient(ellipse_at_center,white_20%,transparent_75%)]" />

      {/* Spotlights */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Spotlight
          className="opacity-50 -top-20 -left-10 md:left-20"
          fill="#CBACF9"
        />
        <div className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-purple/15 blur-3xl" />
      </div>

      <div className="relative z-[1] max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <RiseOnScroll delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple/30 bg-purple/10 text-purple text-xs sm:text-sm font-medium tracking-wide mb-6">
              <Sparkles className="w-4 h-4" />
              <span>AI-Assisted Development</span>
            </div>
          </RiseOnScroll>

          <RiseOnScroll delay={0.2}>
            <h2 className="heading text-white mb-6">
              Building Smarter{" "}
              <span className="text-purple">with AI</span>
            </h2>
          </RiseOnScroll>

          <RiseOnScroll delay={0.3}>
            <p className="text-base sm:text-lg text-white-200 leading-relaxed">
              I leverage advanced AI tools to accelerate software development, solve complex engineering problems and transform ideas into scalable, production-ready digital products. My workflow combines human decision-making, technical knowledge and AI-powered development.
            </p>
          </RiseOnScroll>
        </div>

        {/* AI Tools Grid */}
        <RiseOnScroll delay={0.35}>
          <div className="mt-14 mb-20">
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-4xl mx-auto">
              {aiTools.map(({ name, icon: Icon, accent }) => (
                <div
                  key={name}
                  className="group relative flex items-center gap-3 px-4 sm:px-5 py-3 rounded-2xl bg-black-200 border border-black-300 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple/50 hover:shadow-[0_0_25px_rgba(203,172,249,0.15)]"
                >
                  <div
                    className={`w-9 h-9 rounded-xl bg-gradient-to-br border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${accent}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm sm:text-base font-medium text-white-800 group-hover:text-white transition-colors">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </RiseOnScroll>

        {/* Capabilities Subheading */}
        <RiseOnScroll delay={0.2}>
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              AI-Assisted Development{" "}
              <span className="text-purple">Capabilities</span>
            </h3>
          </div>
        </RiseOnScroll>

        {/* Capabilities Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map(({ title, description, icon: Icon }, index) => (
            <RiseOnScroll key={title} delay={0.15 + index * 0.06}>
              <div className="group relative h-full overflow-hidden rounded-3xl bg-black-200 border border-black-300 backdrop-blur-sm p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-purple/50 hover:shadow-[0_10px_40px_rgba(203,172,249,0.12)]">
                {/* Corner glow on hover */}
                <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-purple/15 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative z-10 flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-purple/10 border border-purple/25 text-purple flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-purple/20">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h4 className="text-xl font-bold text-white-800 group-hover:text-white transition-colors">
                    {title}
                  </h4>

                  <p className="text-sm sm:text-base text-white-200 leading-relaxed group-hover:text-white-700 transition-colors">
                    {description}
                  </p>
                </div>
              </div>
            </RiseOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIDevelopment;
