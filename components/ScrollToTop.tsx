"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", toggleVisibility);

    return () =>
      window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollTop}
      className="
        fixed
        bottom-8
        right-8
        z-50
        h-12
        w-12
        rounded-full
        bg-purple-600
        text-white
        shadow-lg
        shadow-purple-500/40
        hover:bg-purple-700
        hover:scale-110
        transition-all
        duration-300
      "
      aria-label="Scroll to top"
    >
      <ChevronUp className="mx-auto" />
    </button>
  );
}