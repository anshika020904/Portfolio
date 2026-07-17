"use client";

import Reveal from "../Reveal";

import {
  FaJava,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiJavascript,
  SiMysql,
  SiCplusplus,
} from "react-icons/si";

const skills = [
  { name: "Java", icon: <FaJava size={40} className="text-orange-500" /> },
  { name: "Python", icon: <FaPython size={40} className="text-yellow-400" /> },
  { name: "C++", icon: <SiCplusplus size={40} className="text-blue-500" /> },
  { name: "JavaScript", icon: <SiJavascript size={40} className="text-yellow-300" /> },
  { name: "TypeScript", icon: <SiTypescript size={40} className="text-blue-400" /> },
  { name: "React", icon: <FaReact size={40} className="text-cyan-400" /> },
  { name: "Next.js", icon: <SiNextdotjs size={40} className="text-white" /> },
  { name: "HTML5", icon: <FaHtml5 size={40} className="text-orange-600" /> },
  { name: "CSS3", icon: <FaCss3Alt size={40} className="text-blue-500" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss size={40} className="text-cyan-400" /> },
  { name: "MySQL", icon: <SiMysql size={40} className="text-blue-600" /> },
  { name: "Git", icon: <FaGitAlt size={40} className="text-orange-500" /> },
  { name: "GitHub", icon: <FaGithub size={40} className="text-white" /> },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 px-6 bg-gradient-to-b from-black to-zinc-900 text-white"
    >
      <Reveal>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            My Tech Stack
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="bg-zinc-800 rounded-xl p-6 flex flex-col items-center justify-center shadow-lg hover:shadow-purple-500/30 hover:scale-105 transition duration-300"
              >
                {skill.icon}

                <p className="mt-4 font-medium">
                  {skill.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}