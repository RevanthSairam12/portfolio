import React from 'react';
import { ExternalLink } from 'lucide-react';
import RiseOnScroll from './ui/RiseOnScroll';
import Image from 'next/image';

interface Project {
  title: string;
  description: string;
  link: string;
  technologies: {
    name: string;
    icon: string;
  }[],
  projimg: string;
}

const projects: Project[] = [

  {
  title: "CampusNest",
  description: "A student-centric platform developed using HTML, CSS, JavaScript, and Python to connect peers, resources, and campus events with a simple yet functional design.",
  link: "https://campusnest.xyz/home", // updated per request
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
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="absolute inset-0">
                        <Image 
                          src={project.projimg} 
                          alt={project.title}
                          fill
                          className="object-cover rounded-3xl transition-all duration-700 hover:scale-110"
                        />
                      </a>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`p-6 sm:p-8 space-y-6 flex flex-col justify-center ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                    <h2 className="text-2xl font-bold text-gray-900 text-center md:text-left">
                      {project.title}
                    </h2>
                    <p className="text-gray-600 text-center md:text-left">
                      {project.description}
                    </p>
                    
                    {/* Technologies */}
                    <div className="flex text-center items-center md:justify-start justify-center flex-wrap gap-4 py-2">
                      {project.technologies.map((tech, techIndex) => (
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
                      ))}
                    </div>

                    {/* Project Link */}
                    <div className="flex md:justify-start justify-center pt-2">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-2 border-white inline-flex items-center gap-2 px-6 py-3 bg-violet-600 font-semibold text-white rounded-3xl hover:bg-white hover:text-violet-600 hover:border-violet-600 transition-colors"
                      >
                        View Live
                        <ExternalLink className="w-4 h-4 font-bold" />
                      </a>
                    </div>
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