"use client";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";
import RiseOnScroll from "./ui/RiseOnScroll";

const testimonials = [
  {
    text: "Revanth transformed our ideas into a clean, functional website for the Entrepreneurship Cell. His eye for design and attention to usability made the platform highly engaging for students.",
    imageSrc: "/faculty.jpg",
    name: "Faculty Coordinator",
    username: "REC E-Cell",
    bgColor: "bg-pink-100",
  },
  {
    text: "Collaborating with Revanth on our Discord bot project was a great experience. He was always proactive, quick to fix issues, and ensured smooth deployment.",
    imageSrc: "/aryan.jpg",
    name: "Aryan",
    username: "Project Collaborator",
    bgColor: "bg-blue-100",
  },
  {
    text: "Revanth's leadership and technical skills made working on the Discord bot project smooth and efficient. He kept the team motivated and handled challenges well.",
    imageSrc: "/anchal.jpeg",
    name: "Anchal Dayal",
    username: "Team Member",
    bgColor: "bg-purple-100",
  },
  {
    text: "From ideation to execution, Revanth always brings creativity and technical clarity. His freelance work reflects the same dedication he shows in team projects.",
    imageSrc: "/new-square-pink.png",
    name: "Freelance Partner",
    username: "Project Collaborator",
    bgColor: "bg-yellow-100",
  },
  {
    text: "The college fest website developed by Revanth was one of the highlights of our event. It had a modern look, was easy to navigate, and made registrations hassle-free.",
    imageSrc: "/fest.png",
    name: "Fest Organizing Committee",
    username: "REC",
    bgColor: "bg-green-100",
  },
  {
    text: "Revanth transformed our ideas into a clean, functional website for the Entrepreneurship Cell. His eye for design and attention to usability made the platform highly engaging for students.",
    imageSrc: "/faculty.jpg",
    name: "Faculty Coordinator",
    username: "REC E-Cell",
    bgColor: "bg-indigo-100",
  },
  {
    text: "Collaborating with Revanth on our Discord bot project was a great experience. He was always proactive, quick to fix issues, and ensured smooth deployment.",
    imageSrc: "/aryan.jpg",
    name: "Aryan",
    username: "Project Collaborator",
    bgColor: "bg-orange-100",
  },
  {
    text: "Revanth's leadership and technical skills made working on the Discord bot project smooth and efficient. He kept the team motivated and handled challenges well.",
    imageSrc: "/anchal.jpeg",
    name: "Anchal Dayal",
    username: "Team Member",
    bgColor: "bg-red-100",
  },
   {
    text: "From ideation to execution, Revanth always brings creativity and technical clarity. His freelance work reflects the same dedication he shows in team projects.",
    imageSrc: "/new-square-pink.png",
    name: "Freelance Partner",
    username: "Project Collaborator",
    bgColor: "bg-yellow-100",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

const TestimonialsColumn = (props: {
  className?: string;
  testimonials: typeof testimonials;
  duration?: number;
}) => {
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const isMobile = props.className?.includes('md:hidden');

  useEffect(() => {
    setShouldAnimate(true);
  }, []);

  return (
    <div className={props.className}>
      <motion.div
        animate={shouldAnimate ? {
          translateY: isMobile ? "-33.33%" : "-50%",
        } : { translateY: "0%" }}
        initial={{ translateY: "0%" }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[...new Array(isMobile ? 4 : 2)].fill(0).map((_, outerIndex) => (
          <React.Fragment key={`column-${outerIndex}`}>
            {props.testimonials.map(({ text, imageSrc, name, username, bgColor }, innerIndex) => (
              <div key={`testimonial-${outerIndex}-${innerIndex}-${name}`} className="card">
                <div>{text}</div>
                <div className="flex items-center gap-2 mt-5">
                  <div className={`relative h-10 w-10 rounded-full ${bgColor} flex items-center justify-center overflow-hidden`}>
                    <Image
                      src={imageSrc}
                      alt={name}
                      width={40}
                      height={40}
                      className="h-10 w-10 object-contain"
                    />
                  </div>
                  <div className="flex flex-col">
                    <div className="font-medium tracking-tight leading-5">
                      {name}
                    </div>
                    <div className="leading-5 tracking-tight">{username}</div>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};

export const Testimonials = () => {
  return (
    <section id="testimonials" className="bg-white mb-9">
      <div className="container">
        <div className="section-heading mb-24">
          <RiseOnScroll delay={0.2}>
            <h1 className="heading text-black-100 mt-20">
              What Others{" "}
              <span className="text-purple">Say</span>
            </h1>
          </RiseOnScroll>

          <RiseOnScroll delay={0.3}>
            <p className="section-description mt-5">
              From people I have worked with, supervisors, mentors and users of my projects.
            </p>
          </RiseOnScroll>
        </div>
        <div className="flex flex-col md:flex-row justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] max-h-[738px] overflow-hidden">
          <TestimonialsColumn testimonials={testimonials} duration={45} className="md:hidden" />
          <TestimonialsColumn testimonials={firstColumn} duration={15} className="hidden md:block" />
          <TestimonialsColumn
            testimonials={secondColumn}
            className="hidden md:block"
            duration={19}
          />
          <TestimonialsColumn
            testimonials={thirdColumn}
            className="hidden lg:block"
            duration={17}
          />
        </div>
      </div>
    </section>
  );
};
