"use client";

import Image from "next/image";
import Reveal from "../Reveal";

const certifications = [
  {
    title: "Oracle Certified AI Foundations Associate",
    issuer: "Oracle",
    year: "2025",
    category: "Artificial Intelligence",
    image: "/certificates/oracle-ai.jpg",
  },
  {
    title: "Introduction to C++",
    issuer: "SoloLearn",
    year: "2026",
    category: "C++ | Data Structures",
    image: "/certificates/cpp.jpg",
  },
  {
    title: "Introduction to C",
    issuer: "SoloLearn",
    year: "2026",
    category: "Programming Fundamentals",
    image: "/certificates/c.jpeg",
  },
  {
    title: "Getting Started with Full Stack Java Development",
    issuer: "Simplilearn",
    year: "2025",
    category: "Full Stack Development",
    image: "/certificates/fullstack-java.jpg",
  },
  {
    title: "Scrum Master Certification",
    issuer: "Agile Enterprise Coach",
    year: "2025",
    category: "Agile Methodology",
    image: "/certificates/scrum.jpg",
  },
  {
    title: "Computer Fundamentals Skill-Up",
    issuer: "GeeksforGeeks",
    year: "2025",
    category: "Computer Science Fundamentals",
    image: "/certificates/gfg-cs.jpg",
  },
  {
    title: "Young Turks 2025 - Certificate of Merit",
    issuer: "Naukri Campus",
    year: "2025",
    category: "Achievement | 97.83 Percentile",
    image: "/certificates/young-turks.jpg",
  },
  {
    title: "Best Closer Award",
    issuer: "Younity",
    year: "2025",
    category: "Client Dealing • Revenue Generation",
    image: "/certificates/younity.jpg",
  },
  {
    title: "Human Resources Internship",
    issuer: "Marpu Foundation",
    year: "2023",
    category: "Internshala Internship",
    image: "/certificates/hr-internship.png",
  },
  {
    title: "Coding Essentials",
    issuer: "Scaler Topics",
    year: "2025",
    category: "Logic Building",
    image: "/certificates/scaler-coding.jpg",
  },
  {
    title: "Maths for Programmers",
    issuer: "Scaler Topics",
    year: "2025",
    category: "Programming Mathematics",
    image: "/certificates/scaler-maths.jpg",
  },
  {
    title: "Adobe Experience Cloud Suite",
    issuer: "Infosys Springboard",
    year: "2025",
    category: "Adobe Experience Cloud",
    image: "/certificates/infosys-adobe.jpg",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative py-20 px-6 bg-gradient-to-b from-black to-zinc-950 text-white overflow-hidden"
    >
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-600/20 blur-[160px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-500/10 blur-[160px] rounded-full" />

      <Reveal>
        <div className="relative max-w-7xl mx-auto">

          <h2 className="text-4xl font-bold text-center text-purple-400 mb-4">
            Certifications & Achievements
          </h2>

          <p className="text-center text-gray-400 max-w-2xl mx-auto mb-14">
            Professional certifications, internships and achievements showcasing
            my technical skills, continuous learning and career growth.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">

            {certifications.map((cert) => (

              <Reveal key={cert.title}>

                <a
                  href={cert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group h-full block"
                >

                  <div
                    className="
                    h-full
                    flex
                    flex-col
                    bg-zinc-900/90
                    border
                    border-zinc-800
                    rounded-2xl
                    overflow-hidden
                    transition-all
                    duration-500
                    hover:border-purple-500
                    hover:-translate-y-2
                    hover:shadow-2xl
                    hover:shadow-purple-500/20
                    "
                  >

                    <div className="relative aspect-[4/3] overflow-hidden">

                      <Image
                        src={cert.image}
                        alt={cert.title}
                        fill
                        sizes="(max-width:768px) 100vw,(max-width:1200px) 50vw,33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                    </div>

                    <div className="flex flex-col flex-1 p-6">

                      <span className="inline-block w-fit px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-xs mb-4">
                        {cert.year}
                      </span>

                      <h3 className="text-xl font-semibold leading-7 mb-3">
                        {cert.title}
                      </h3>

                      <p className="text-purple-400 font-medium">
                        {cert.issuer}
                      </p>

                      <p className="mt-3 text-gray-400 text-sm leading-6 flex-1">
                        {cert.category}
                      </p>

                      <div className="mt-6 text-purple-400 text-sm font-medium group-hover:translate-x-1 transition">
                        View Certificate →
                      </div>

                    </div>

                  </div>

                </a>

              </Reveal>

            ))}

          </div>

        </div>
      </Reveal>
    </section>
  );
}