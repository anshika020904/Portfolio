"use client";

import Reveal from "../Reveal";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "AI-Powered Skin Cancer Detection",
    description:
      "Deep learning based CNN model for early skin cancer detection with around 91% accuracy.",
    tech: ["Python", "TensorFlow", "CNN", "Flask"],
    github: "https://github.com/anshika020904/SkinCancerDetection",
    demo: "#",
  },
  {
    title: "Solar Power Prediction",
    description:
      "Machine learning model that predicts solar power generation using environmental parameters.",
    tech: ["Python", "Scikit-Learn", "Pandas"],
    github:
      "https://github.com/anshika020904/Solar_power_prediction_linear_regression",
    demo: "#",
  },
  {
    title: "Finance Manager App",
    description:
      "Personal finance tracker to manage income, expenses and budgeting efficiently.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/anshika020904/Finance-Manager-App",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 px-6 bg-black text-white"
    >
      <Reveal>
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold text-center mb-12">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-zinc-900 rounded-2xl p-6 border border-zinc-800 hover:border-purple-500 hover:-translate-y-2 transition duration-300 shadow-lg hover:shadow-purple-500/30"
              >
                <h3 className="text-2xl font-bold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="bg-purple-600/20 text-purple-300 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-purple-400 hover:text-purple-300"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-purple-400 hover:text-purple-300"
                  >
                    <FaExternalLinkAlt />
                    Live
                  </a>

                </div>

              </div>
            ))}

          </div>

        </div>
      </Reveal>
    </section>
  );
}