"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      if (window.scrollY < 100) {
        setActive("Home");
        return;
      }

      const sections = [
        "about",
        "skills",
        "projects",
        "experience",
        "education",
        "certifications",
        "contact",
      ];

      let current = "Home";

      sections.forEach((id) => {
        const section = document.getElementById(id);

        if (!section) return;

        const top = section.offsetTop - 150;

        if (window.scrollY >= top) {
          current = id.charAt(0).toUpperCase() + id.slice(1);
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl border-b border-purple-500/20 shadow-lg"
          : "bg-transparent"
      }`}
    >

      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">


        {/* Logo */}
        <a
          href="#"
          className="
          text-3xl 
          font-extrabold
          bg-gradient-to-r 
          from-white 
          via-purple-300 
          to-purple-500
          bg-clip-text
          text-transparent
          hover:scale-105
          transition
          "
        >
          Anshika<span className="text-purple-500">.</span>
        </a>



        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-7">

          {links.map((link) => (
            <li key={link.name}>

              <a
                href={link.href}
                className={`
                relative
                transition-all
                duration-300
                text-sm
                font-medium
                ${
                  active === link.name
                  ? "text-purple-400"
                  : "text-gray-300 hover:text-purple-400"
                }
                `}
              >

                {link.name}

                {active === link.name && (
                  <span
                    className="
                    absolute
                    left-0
                    -bottom-2
                    w-full
                    h-[2px]
                    bg-purple-500
                    rounded-full
                    "
                  />
                )}

              </a>

            </li>
          ))}

        </ul>



        {/* Mobile Button */}
        <button
          className="lg:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={30}/> : <Menu size={30}/>}
        </button>


      </nav>



      {/* Mobile Menu */}

      {open && (

        <div
          className="
          lg:hidden
          bg-zinc-950/95
          backdrop-blur-xl
          border-t
          border-zinc-800
          animate-in
          slide-in-from-top
          duration-300
          "
        >

          {links.map((link)=>(

            <a
              key={link.name}
              href={link.href}
              onClick={()=>{
                setOpen(false);
                setActive(link.name);
              }}

              className={`
              block
              px-6
              py-4
              border-b
              border-zinc-800
              transition
              ${
                active===link.name
                ? "text-purple-400 bg-purple-500/10"
                : "text-gray-300 hover:bg-zinc-900"
              }
              `}
            >
              {link.name}
            </a>

          ))}


        </div>

      )}


    </header>
  );
}