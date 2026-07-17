"use client";

import Reveal from "../Reveal";
import {
  FaCode,
  FaLaptopCode,
  FaBrain,
  FaRocket,
} from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-zinc-950 text-white py-24 px-6 overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-600 rounded-full blur-[160px] opacity-20"></div>
      <div className="absolute bottom-10 right-20 w-72 h-72 bg-pink-500 rounded-full blur-[160px] opacity-20"></div>


      <Reveal>
        <div className="max-w-6xl mx-auto relative z-10">


          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            About <span className="text-purple-500">Me</span>
          </h2>


          <div className="grid md:grid-cols-2 gap-10 items-center">


            {/* Left Content */}
            <div
              className="
              bg-zinc-900/70
              border border-zinc-800
              rounded-3xl
              p-8
              hover:border-purple-500
              transition-all
              duration-300
              "
            >

              <p className="text-gray-300 text-lg leading-8">
                I am a Computer Science Engineering graduate passionate about
                building scalable and user-friendly software solutions.
                My focus is on Full Stack Development, React, Next.js,
                TypeScript and modern web technologies.
              </p>


              <p className="text-gray-300 text-lg leading-8 mt-5">
                Along with software development, I have hands-on experience
                in Artificial Intelligence and Machine Learning projects,
                including model development, data processing and real-world
                problem solving.
              </p>


              <p className="text-purple-400 font-semibold mt-6">
                🚀 Always learning. Always building.
              </p>

            </div>



            {/* Right Skills Cards */}
            <div className="grid grid-cols-2 gap-5">


              <div className="
              bg-zinc-900
              border border-zinc-800
              rounded-2xl
              p-6
              hover:-translate-y-2
              hover:border-purple-500
              transition
              ">
                <FaCode className="text-purple-400 text-3xl mb-4"/>
                <h3 className="font-semibold text-lg">
                  Clean Code
                </h3>
                <p className="text-gray-400 text-sm mt-2">
                  Writing efficient and maintainable solutions.
                </p>
              </div>



              <div className="
              bg-zinc-900
              border border-zinc-800
              rounded-2xl
              p-6
              hover:-translate-y-2
              hover:border-purple-500
              transition
              ">
                <FaLaptopCode className="text-purple-400 text-3xl mb-4"/>
                <h3 className="font-semibold text-lg">
                  Full Stack
                </h3>
                <p className="text-gray-400 text-sm mt-2">
                  Building modern web applications.
                </p>
              </div>



              <div className="
              bg-zinc-900
              border border-zinc-800
              rounded-2xl
              p-6
              hover:-translate-y-2
              hover:border-purple-500
              transition
              ">
                <FaBrain className="text-purple-400 text-3xl mb-4"/>
                <h3 className="font-semibold text-lg">
                  AI & ML
                </h3>
                <p className="text-gray-400 text-sm mt-2">
                  Experience with intelligent systems.
                </p>
              </div>



              <div className="
              bg-zinc-900
              border border-zinc-800
              rounded-2xl
              p-6
              hover:-translate-y-2
              hover:border-purple-500
              transition
              ">
                <FaRocket className="text-purple-400 text-3xl mb-4"/>
                <h3 className="font-semibold text-lg">
                  Growth Mindset
                </h3>
                <p className="text-gray-400 text-sm mt-2">
                  Improving skills every day.
                </p>
              </div>


            </div>

          </div>


        </div>
      </Reveal>

    </section>
  );
}