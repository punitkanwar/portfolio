"use client";

import { useEffect, useState } from "react";
import {
  Award,
  Code2,
  FolderKanban,
  House,
  Mail,
  Moon,
  Sun,
  UserRound,
} from "lucide-react";
import { FloatingNav } from "./floating-navbar";

const navItems = [
  { name: "Home", link: "#home", icon: <House className="h-4 w-4" /> },
  { name: "About", link: "#about", icon: <UserRound className="h-4 w-4" /> },
  { name: "Skills", link: "#skills", icon: <Code2 className="h-4 w-4" /> },
  {
    name: "Certifications",
    link: "#certifications",
    icon: <Award className="h-4 w-4" />,
  },
  {
    name: "Projects",
    link: "#projects",
    icon: <FolderKanban className="h-4 w-4" />,
  },
  { name: "Contact", link: "#contact", icon: <Mail className="h-4 w-4" /> },
];

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <FloatingNav
      navItems={navItems}
      darkMode={darkMode}
      onThemeToggle={() => setDarkMode((current) => !current)}
      themeIcon={
        darkMode ? (
          <Sun className="h-[18px] w-[18px]" />
        ) : (
          <Moon className="h-[18px] w-[18px]" />
        )
      }
    />
  );
}
