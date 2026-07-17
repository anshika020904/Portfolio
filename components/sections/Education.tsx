"use client";

import Reveal from "../Reveal";

export default function Education() {
  const education = [
    {
      year: "2022 - 2026",
      title: "Bachelor of Technology (B.Tech)",
      subtitle: "Computer Science Engineering (AI & ML)",
      institute: "Pranveer Singh Institute of Technology (PSIT), Kanpur",
      score: "CGPA: 7.9 / 10",
    },
    {
      year: "2021",
      title: "Senior Secondary (Class XII)",
      subtitle: "Science Stream",
      institute: "Kumari Udyan Girls Inter College",
      score: "Percentage: 85%",
    },
    {
      year: "2019",
      title: "Secondary (Class X)",
      subtitle: "High School",
      institute: "Kumari Udyan Girls Inter College",
      score: "Percentage: 84%",
    },
  ];

  return (
    <section
      id="education"
      className="py-20 px-6 bg-gradient-to-b from-zinc-950 to-black text-white"
    >
      <div className="max-w-5xl mx-auto">

        <Reveal>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            My Education
          </h2>
        </Reveal>


        <div className="relative">

          {/* Timeline Line */}
          <div className="absolute left-5 md:left-1/2 top-0 h-full w-[2px] bg-purple-600"></div>


          <div className="space-y-12">

            {education.map((item, index) => (
              <Reveal key={index}>

                <div
                  className={`relative flex items-center ${
                    index % 2 === 0
                      ? "md:flex-row"
                      : "md:flex-row-reverse"
                  }`}
                >

                  {/* Circle */}
                  <div className="absolute left-[9px] md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-purple-500 shadow-[0_0_20px_#a855f7]"></div>


                  {/* Card */}

                  <div className="ml-12 md:ml-0 md:w-5/12">

                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-purple-500 hover:scale-105 transition duration-300 shadow-lg">

                      <span className="inline-block px-4 py-1 rounded-full bg-purple-600/20 text-purple-400 text-sm mb-4">
                        📅 {item.year}
                      </span>


                      <h3 className="text-2xl font-semibold mb-2">
                        {item.title}
                      </h3>


                      <p className="text-purple-400 mb-3">
                        {item.subtitle}
                      </p>


                      <p className="text-gray-300 mb-3">
                        {item.institute}
                      </p>


                      <p className="text-gray-400">
                        {item.score}
                      </p>

                    </div>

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