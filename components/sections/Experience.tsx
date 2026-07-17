"use client";

import Reveal from "../Reveal";

const experiences = [
  {
    role: "Machine Learning Engineer Intern",
    company: "FlyRank AI",
    duration: "July 2026 – Present",
    description:
      "Working on machine learning solutions, data preprocessing, model development, and improving AI-based applications.",
  },
  {
    role: "Full Stack Developer Intern",
    company: "CrewKart",
    duration: "2026",
    description:
      "Developing responsive web applications using modern frontend technologies and contributing to full-stack development tasks.",
  },
  {
    role: "AI Intern",
    company: "EduNet Foundation",
    duration: "2025",
    description:
      "Built Solar Power Prediction project using Machine Learning, worked with real-world datasets, and performed data analysis.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative bg-gradient-to-b from-zinc-950 to-black text-white py-20 px-6 overflow-hidden"
    >

      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600 rounded-full blur-[150px] opacity-20" />


      <div className="relative max-w-5xl mx-auto">

        <Reveal>

          <h2 className="text-4xl font-bold text-center text-purple-500 mb-16">
            Experience
          </h2>

        </Reveal>



        <div className="relative">

          {/* Timeline Line */}

          <div className="
          absolute
          left-4
          md:left-1/2
          top-0
          h-full
          w-1
          bg-purple-600/40
          " />



          <div className="space-y-12">


            {experiences.map((exp,index)=>(

              <Reveal key={exp.role}>


                <div
                  className={`
                  relative
                  flex
                  items-center
                  ${
                    index % 2 === 0
                    ? "md:justify-start"
                    : "md:justify-end"
                  }
                  `}
                >



                  {/* Circle */}

                  <div className="
                  absolute
                  left-0
                  md:left-1/2
                  md:-translate-x-1/2
                  w-8
                  h-8
                  rounded-full
                  bg-purple-600
                  border-4
                  border-black
                  shadow-lg
                  shadow-purple-500/50
                  " />



                  {/* Card */}

                  <div
                    className="
                    ml-12
                    md:ml-0
                    md:w-5/12
                    bg-zinc-900
                    border
                    border-zinc-800
                    rounded-2xl
                    p-6
                    hover:border-purple-500
                    hover:-translate-y-2
                    hover:shadow-xl
                    hover:shadow-purple-500/20
                    transition-all
                    duration-500
                    "
                  >

                    <p className="text-sm text-purple-400 mb-2">
                      {exp.duration}
                    </p>


                    <h3 className="text-2xl font-semibold">
                      {exp.role}
                    </h3>


                    <p className="text-purple-400 font-medium mt-2">
                      {exp.company}
                    </p>


                    <p className="text-gray-300 leading-7 mt-4">
                      {exp.description}
                    </p>


                  </div>


                </div>


              </Reveal>


            ))}


          </div>


        </div>


      </div>


    </section>
  );
}