import React from 'react';
import { Database, ExternalLink } from 'lucide-react';
import RiseOnScroll from './ui/RiseOnScroll';
import Image from 'next/image';

interface Project {
  title: string;
  role?: string;
  period?: string;
  description: string;
  highlights?: string[];
  link?: string;
  technologies: {
    name: string;
    icon?: string;
    iconType?: 'database';
  }[];
  projimg: string;
}

const projects: Project[] = [
  {
    title: "Gadzio",
    role: "Founder & Full Stack Developer",
    period: "Nov 2026 – Present",
    description: "Student-run e-commerce startup offering genuine accessories at fair prices with reliable warranty support.",
    highlights: [
      "Load-tested for 150+ simultaneous checkouts.",
      "Integrated PayU payment gateway.",
      "Built using AI-assisted development."
    ],
    link: "https://gadzio.co.in",
    technologies: [
      { name: "Next.js", icon: "/nextjs-icon.svg" },
      { name: "PayU" },
      { name: "E-commerce" }
    ],
    projimg: "/gadzio.png"
  },
  {
    title: "Offizzy",
    role: "Full Stack Engineer",
    period: "Mar 2026 – Present",
    description: "Upcoming job discovery and application platform designed to simplify the job search experience.",
    link: "https://offizzy.in",
    technologies: [
      { name: "React", icon: "/react-logo.svg" },
      { name: "Next.js", icon: "/nextjs-icon.svg" },
      { name: "TypeScript", icon: "/typeScript.svg" },
      { name: "Node.js", icon: "/node-logo.svg" },
      { name: "PostgreSQL", iconType: "database" }
    ],
    projimg: "/offizzy.png"
  },
  {
    title: "Clstr.in",
    role: "Lead Web Developer",
    period: "Jan 2026 – Present",
    description: "Verified campus networking platform for student discovery, collaboration and alumni mentorship.",
    highlights: [
      "600 registered users and 40–60 active users.",
      "Improved scalability, core features and UI/UX.",
      "Part of a Top 10 Vizag Cluster project at CIC I3 Conclave."
    ],
    link: "https://clstr.in",
    technologies: [],
    projimg: "/clstr.png"
  },
  {
    title: "CampusNest",
    description: "A student-centric platform developed using HTML, CSS, JavaScript, and Python to connect peers, resources, and campus events with a simple yet functional design.",
    technologies: [
      { name: "HTML", icon: "/html5-logo.svg" },
      { name: "CSS", icon: "/css3-logo.svg" },
      { name: "JavaScript", icon: "/javascript-logo.svg" },
      { name: "Python", icon: "/python-logo.svg" }
    ],
    projimg: "/predict.JPG"
  },
  {
    title: "Entrepreneurship Cell Website",
    description: "Developed the official E-Cell website for REC using Next.js, SQL, and TailwindCSS to showcase initiatives, events, and resources for student entrepreneurs.",
    link: "https://ecellrec.app", // replaced per request
    technologies: [
      { name: "Next.js", icon: "/nextjs-icon.svg" },
      { name: "SQL", icon: "/mysql.svg" },
      { name: "TailwindCSS", icon: "/tailwind-logo.svg" }
    ],
    projimg: "/ecel.JPG"
  },
  {
    title: "E-Summit Website",
    description: "Created the official website for REC’s flagship E-Summit using React.js, featuring event schedules, registrations, and a responsive design for a smooth user experience.",
    link: "https://esummit-rec.vercel.app", // replace with actual link
    technologies: [
      { name: "React.js", icon: "/react-logo.svg" },
      { name: "JavaScript", icon: "/javascript-logo.svg" },
      { name: "CSS", icon: "/css3-logo.svg" }
    ],
    projimg: "/esumt.JPG"
  }
];

function Projects() {

  return (
    <div id="projects" className="min-h-screen  bg-white">
      {/* Header */}
      <header className="py-16 px-4 md:px-8 text-center">
        <RiseOnScroll delay={0.2}>
          <h1 className="text-4xl md:text-5xl font-bold heading text-gray-900 mb-4 relative inline-block">
            Selected{" "}
            <span className="relative inline-block">
              <span className='relative z-10 text-purple'>Projects</span>
            </span>
          </h1>
        </RiseOnScroll>

        <RiseOnScroll delay={0.3}>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
            A collection of projects that showcase my expertise in software development, data and AI. Each project represents a unique challenge and solution.
          </p>


        </RiseOnScroll>
      </header>

      {/* Projects Grid */}
      <main className="px-4 md:px-8 max-w-6xl mx-auto pb-16 md:mb-32 sm:mb-14" data-cursor="projects">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {projects.map((project, index) => (
            <RiseOnScroll key={index} delay={0.2 + (index * 0.05)}>
              <div
                className={`bg-gray-50 rounded-3xl overflow-hidden shadow-sm transform transition-all duration-1000 ease-out
                  ${index % 2 === 1 ? 'md:translate-y-24' : ''}`}
              >
                <div className="md:grid md:grid-cols-2 md:gap-0">
                  {/* Image */}
                  <div className={`px-4 sm:px-6 md:px-6 pt-6 sm:pt-8 md:pt-6 overflow-hidden ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                    <div className="relative w-full h-56 sm:h-72 md:h-full md:min-h-[280px] rounded-3xl bg-gray-100 overflow-hidden">
                      {project.link ? (
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="absolute inset-0">
                          <Image 
                            src={project.projimg} 
                            alt={project.title}
                            fill
                            className="object-cover rounded-3xl transition-all duration-700 hover:scale-110"
                          />
                        </a>
                      ) : (
                        <div className="absolute inset-0">
                          <Image 
                            src={project.projimg} 
                            alt={project.title}
                            fill
                            className="object-cover rounded-3xl transition-all duration-700 hover:scale-110"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`p-6 sm:p-8 space-y-5 flex flex-col justify-center ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                    <div className="space-y-1.5 text-center md:text-left">
                      <h2 className="text-2xl font-bold text-gray-900">
                        {project.title}
                      </h2>
                      {(project.role || project.period) && (
                        <p className="text-sm font-medium text-violet-600">
                          {[project.role, project.period].filter(Boolean).join(' · ')}
                        </p>
                      )}
                    </div>
                    <p className="text-gray-600 text-center md:text-left">
                      {project.description}
                    </p>

                    {/* Highlights */}
                    {project.highlights && project.highlights.length > 0 && (
                      <ul className="space-y-1.5 text-sm text-gray-600 text-left">
                        {project.highlights.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    
                    {/* Technologies */}
                    {project.technologies.length > 0 && (
                      <div className="flex text-center items-center md:justify-start justify-center flex-wrap gap-3 py-1">
                        {project.technologies.map((tech, techIndex) =>
                          tech.icon ? (
                            <div key={techIndex} className="flex items-center gap-2">
                              <Image
                                src={tech.icon}
                                alt={tech.name}
                                width={40}
                                height={40}
                                className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                              />
                              <span className="text-sm sm:text-base text-gray-600">{tech.name}</span>
                            </div>
                          ) : tech.iconType === 'database' ? (
                            <div key={techIndex} className="flex items-center gap-2">
                              <Database className="w-7 h-7 sm:w-8 sm:h-8 text-sky-700" aria-hidden="true" />
                              <span className="text-sm sm:text-base text-gray-600">{tech.name}</span>
                            </div>
                          ) : (
                            <span
                              key={techIndex}
                              className="px-3 py-1 rounded-full bg-violet-50 text-violet-700 border border-violet-100 text-xs sm:text-sm font-medium"
                            >
                              {tech.name}
                            </span>
                          )
                        )}
                      </div>
                    )}

                    {/* Project Link */}
                    {project.link && (
                      <div className="flex md:justify-start justify-center pt-2">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border-2 border-white inline-flex items-center gap-2 px-6 py-3 bg-violet-600 font-semibold text-white rounded-3xl hover:bg-white hover:text-violet-600 hover:border-violet-600 transition-colors"
                        >
                          Visit Website
                          <ExternalLink className="w-4 h-4 font-bold" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </RiseOnScroll>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Projects;