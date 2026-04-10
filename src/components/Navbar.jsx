import React from "react";
import { useTheme } from "../App";
import { GrGithub } from "react-icons/gr";
import { BsMoon } from "react-icons/bs";
import { PiSun } from "react-icons/pi";

export const Navbar = () => {
  const { dark, setDark } = useTheme();
  return (
    <nav
      className={`
      sticky top-0 z-50 flex items-center justify-between px-6 h-[60px]  backdrop-blur-md border-b transition-all duration-300
      ${
        dark
          ? "bg-[#0d1117]/85 border-[#30363d] text-[#e6edf3]"
          : "bg-white/85 border-[#d0d7de] text-[#24292f]"
      }
    `}
    >
      <div className="flex items-center gap-2.5">
        <span className={dark ? "text-[#e6edf3]" : "text-[#24292f]"}>
          <GrGithub size={32} />
        </span>
        <span className="font-bold text-[1.1rem] tracking-tight">
          GitHub Explorer
        </span>
      </div>
      <button
        onClick={() => setDark((d) => !d)}
        aria-label="Toggle dark mode"
        className={`
            w-10 h-10 rounded-full
          flex items-center justify-center
        transition-all duration-200
          hover:opacity-75 active:scale-95
     
        `}
      >
        {dark ? <PiSun size={24}/> : <BsMoon size={24} />}
      </button>
    </nav>
  );
};
