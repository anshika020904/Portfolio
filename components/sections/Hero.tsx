"use client";

import Reveal from "../Reveal";

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen pt-24 flex items-center justify-center bg-gradient-to-br from-black via-zinc-900 to-purple-950 text-white px-6">

      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600 rounded-full blur-[150px] opacity-20"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-pink-500 rounded-full blur-[150px] opacity-20"></div>

      {/* Hero Content */}
      <Reveal>
        <div className="relative z-10 max-w-5xl text-center">

          <p className="text-purple-400 text-lg mb-3 font-medium animate-pulse">
            👋 Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 bg-gradient-to-r from-white via-purple-300 to-purple-500 bg-clip-text text-transparent">
            Anshika Dwivedi
          </h1>

          <h2 className="text-2xl md:text-3xl text-purple-400 mb-6">
            Software Developer | Full Stack Developer
          </h2>

          <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-10 leading-8">
            Computer Science Engineering graduate passionate about building
            scalable, responsive and user-friendly web applications using
            React, Next.js, TypeScript and Tailwind CSS. I love solving
            real-world problems through clean and efficient code.
          </p>

          <div className="flex flex-wrap justify-center gap-4">

            <a
              href="#projects"
              className="bg-purple-600 hover:bg-purple-700 hover:scale-105 px-6 py-3 rounded-lg font-semibold transition duration-300"
            >
              🚀 View Projects
            </a>

            <a
              href="#contact"
              className="border border-purple-500 hover:bg-purple-600 hover:scale-105 px-6 py-3 rounded-lg font-semibold transition duration-300"
            >
              📩 Contact Me
            </a>

            <a
              href="/Resume.pdf"
              download
              className="bg-white text-black hover:bg-gray-200 hover:scale-105 px-6 py-3 rounded-lg font-semibold transition duration-300"
            >
              📄 Download Resume
            </a>

          </div>

          <div className="flex justify-center gap-8 mt-12 text-lg">

            <a
              href="https://github.com/anshika020904"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 hover:scale-110 transition duration-300"
            >
              💻 GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/anshika-dwivedi-a9276a260/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400 hover:scale-110 transition duration-300"
            >
              💼 LinkedIn
            </a>

          </div>

          <div className="mt-14 animate-bounce text-3xl text-purple-400">
            ↓
          </div>

        </div>
      </Reveal>

    </section>
  );
}