"use client";

import Reveal from "../Reveal";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaFileDownload,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-6 bg-gradient-to-b from-zinc-900 to-black text-white"
    >
      <Reveal>
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-gradient-to-r from-white via-purple-300 to-purple-500 bg-clip-text text-transparent">
            Let's Connect
          </h2>

          <p className="text-center text-gray-400 max-w-3xl mx-auto mb-14 leading-8">
            I'm actively seeking Software Developer and Full Stack Developer
            opportunities. Feel free to reach out for internships, full-time
            roles, collaborations, or simply to connect.
          </p>

          <div className="grid md:grid-cols-2 gap-6">

            {/* Email */}
            <a
              href="mailto:2k22.csaiml.2213521@gmail.com"
              className="bg-zinc-900 border border-zinc-800 hover:border-purple-500 rounded-2xl p-6 transition duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-purple-500/30"
            >
              <FaEnvelope className="text-4xl text-purple-400 mb-4" />

              <h3 className="text-xl font-semibold mb-2">
                Email
              </h3>

              <p className="text-gray-400 break-all">
                2k22.csaiml.2213521@gmail.com
              </p>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/anshika-dwivedi-a9276a260"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-zinc-900 border border-zinc-800 hover:border-purple-500 rounded-2xl p-6 transition duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-purple-500/30"
            >
              <FaLinkedin className="text-4xl text-blue-500 mb-4" />

              <h3 className="text-xl font-semibold mb-2">
                LinkedIn
              </h3>

              <p className="text-gray-400 break-all">
                linkedin.com/in/anshika-dwivedi-a9276a260
              </p>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/anshika020904"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-zinc-900 border border-zinc-800 hover:border-purple-500 rounded-2xl p-6 transition duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-purple-500/30"
            >
              <FaGithub className="text-4xl text-white mb-4" />

              <h3 className="text-xl font-semibold mb-2">
                GitHub
              </h3>

              <p className="text-gray-400 break-all">
                github.com/anshika020904
              </p>
            </a>

            {/* Location */}
            <div
              className="bg-zinc-900 border border-zinc-800 hover:border-purple-500 rounded-2xl p-6 transition duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-purple-500/30"
            >
              <FaMapMarkerAlt className="text-4xl text-red-500 mb-4" />

              <h3 className="text-xl font-semibold mb-2">
                Location
              </h3>

              <p className="text-gray-400">
                Kanpur, Uttar Pradesh, India
              </p>
            </div>

          </div>

          {/* Resume Button */}
          <div className="flex justify-center mt-14">
            <a
              href="/Resume.pdf"
              download
              className="inline-flex items-center gap-3 bg-purple-600 hover:bg-purple-700 px-8 py-4 rounded-xl font-semibold transition duration-300 hover:scale-105 shadow-lg shadow-purple-500/30"
            >
              <FaFileDownload />
              Download Resume
            </a>
          </div>

          {/* Footer */}
          <div className="mt-20 border-t border-zinc-800 pt-8 text-center">

            <h3 className="text-xl font-semibold text-white mb-2">
              Thank you for visiting!
            </h3>

            <p className="text-gray-500 mb-4">
              Looking forward to building something amazing together 🚀
            </p>

            <div className="flex justify-center gap-6 text-2xl mb-6">

              <a
                href="https://github.com/anshika020904"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-purple-400 transition hover:scale-110"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/anshika-dwivedi-a9276a260"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-purple-400 transition hover:scale-110"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:2k22.csaiml.2213521@gmail.com"
                className="hover:text-purple-400 transition hover:scale-110"
              >
                <FaEnvelope />
              </a>

            </div>

            <p className="text-gray-600 text-sm">
              © {new Date().getFullYear()} Anshika Dwivedi • Built with ❤️ using
              Next.js, TypeScript & Tailwind CSS
            </p>

          </div>

        </div>
      </Reveal>
    </section>
  );
}