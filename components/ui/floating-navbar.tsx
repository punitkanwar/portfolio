// "use client";

// import React, { useEffect, useState } from "react";
// import {
//   motion,
//   AnimatePresence,
//   useScroll,
//   useMotionValueEvent,
// } from "motion/react";
// import { cn } from "@/lib/utils";

// type NavItem = {
//   name: string;
//   link: string;
//   icon?: React.ReactNode;
// };

// export const FloatingNav = ({
//   navItems,
//   className,
//   darkMode,
//   onThemeToggle,
//   themeIcon,
// }: {
//   navItems: NavItem[];
//   className?: string;
//   darkMode: boolean;
//   onThemeToggle: () => void;
//   themeIcon: React.ReactNode;
// }) => {
//   const { scrollY } = useScroll();
//   const [visible, setVisible] = useState(true);
//   const [activeSection, setActiveSection] = useState("home");
//   const activeIndex = Math.max(
//     navItems.findIndex(({ link }) => link.slice(1) === activeSection),
//     0
//   );

//   useMotionValueEvent(scrollY, "change", (current) => {
//     const previous = scrollY.getPrevious() ?? 0;

//     if (current < 80) {
//       setVisible(true);
//       return;
//     }

//     setVisible(current < previous);
//   });

//   useEffect(() => {
//     const sections = navItems
//       .map(({ link }) => document.querySelector<HTMLElement>(link))
//       .filter((section): section is HTMLElement => section !== null);

//     const observer = new IntersectionObserver(
//       (entries) => {
//         const current = entries
//           .filter((entry) => entry.isIntersecting)
//           .sort(
//             (first, second) =>
//               first.boundingClientRect.top - second.boundingClientRect.top
//           )[0];

//         if (current) {
//           setActiveSection(current.target.id);
//         }
//       },
//       { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
//     );

//     sections.forEach((section) => observer.observe(section));
//     return () => observer.disconnect();
//   }, [navItems]);

//   return (
//     <AnimatePresence>
//       {visible && (
//         <motion.nav
//           aria-label="Primary navigation"
//           initial={{ opacity: 0, y: -24 }}
//           animate={{ opacity: 1, y: 0 }}
//           exit={{ opacity: 0, y: -24 }}
//           transition={{ duration: 0.28, ease: "easeOut" }}
//           className={cn(
//             "fixed left-1/2 top-5 z-[5000] -translate-x-1/2",
//             "w-[calc(100%-1rem)] sm:top-8 sm:w-auto",
//             className
//           )}
//         >
//           <div className="mx-auto flex w-fit max-w-full items-center gap-2">
//             <div className="relative h-16 w-[calc(100vw-4.25rem)] max-w-[900px] overflow-visible rounded-full bg-[#08090b] px-1.5 shadow-[0_22px_65px_rgba(0,0,0,0.42)] sm:h-[88px] sm:w-[min(78vw,900px)] sm:px-2">
//               <span
//                 aria-hidden="true"
//                 className="pointer-events-none absolute -inset-x-1 -inset-y-1 rounded-full bg-white/[0.035] blur-xl"
//               />
//               <span
//                 aria-hidden="true"
//                 className="pointer-events-none absolute inset-0 rounded-full border border-white/[0.07]"
//               />

//               <span
//                 aria-hidden="true"
//                 className={cn(
//                   "pointer-events-none absolute bottom-[-16px] top-[-16px] z-[1] rounded-[36px] sm:bottom-[-25px] sm:top-[-25px] sm:rounded-[62px]",
//                   "border border-white/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.025)_24%,rgba(0,0,0,0.16)_78%,rgba(255,255,255,0.12))]",
//                   "shadow-[inset_0_0_28px_rgba(255,255,255,0.12),0_18px_42px_rgba(0,0,0,0.32)] backdrop-blur-2xl",
//                   "transition-[left] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none"
//                 )}
//                 style={{
//                   left: `${activeIndex * (100 / navItems.length)}%`,
//                   width: `${100 / navItems.length}%`,
//                 }}
//               >
//                 <span className="absolute left-1/2 top-0 h-5 w-3/4 -translate-x-1/2 rounded-b-full border-b border-x border-blue-400/50 bg-white/[0.08] sm:h-8" />
//                 <span className="absolute bottom-0 left-1/2 h-4 w-3/4 -translate-x-1/2 rounded-t-full border-t border-x border-blue-400/50 bg-white/[0.08] sm:h-7" />
//               </span>

//               <ul className="relative z-10 flex h-full items-stretch">
//                 {navItems.map((navItem) => {
//                   const sectionId = navItem.link.slice(1);
//                   const isActive = activeSection === sectionId;

//                   return (
//                     <li
//                       key={navItem.link}
//                       className="flex min-w-0 flex-1"
//                     >
//                       <a
//                         href={navItem.link}
//                         aria-label={navItem.name}
//                         aria-current={isActive ? "location" : undefined}
//                         title={navItem.name}
//                         onClick={() => setActiveSection(sectionId)}
//                         className={cn(
//                           "group relative flex h-full w-full flex-col items-center justify-center gap-1 sm:gap-1.5",
//                           "rounded-full px-0.5 text-center transition-colors duration-300",
//                           "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-300",
//                           isActive
//                             ? "text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.45)]"
//                             : "text-white/35 hover:text-white/75"
//                         )}
//                       >
//                         {navItem.icon && (
//                           <span
//                             className={cn(
//                               "flex items-center justify-center transition-transform duration-300 group-hover:scale-110 [&_svg]:h-5 [&_svg]:w-5 sm:[&_svg]:h-6 sm:[&_svg]:w-6",
//                               isActive ? "scale-110 text-white" : "text-current"
//                             )}
//                           >
//                             {navItem.icon}
//                           </span>
//                         )}
//                         <span
//                           className={cn(
//                             "hidden max-w-full whitespace-nowrap px-0.5 text-[11px] font-medium leading-none md:block md:text-xs lg:text-sm",
//                             !isActive && "md:hidden"
//                           )}
//                         >
//                           {navItem.name}
//                         </span>
//                       </a>
//                     </li>
//                   );
//                 })}
//               </ul>
//             </div>

//             <button
//               type="button"
//               onClick={onThemeToggle}
//               aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
//               aria-pressed={darkMode}
//               title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
//               className={cn(
//                 "flex h-12 w-12 shrink-0 items-center justify-center rounded-full",
//                 "border border-white/15 bg-[#08090b] text-amber-300 shadow-[0_16px_40px_rgba(0,0,0,0.34)]",
//                 "transition-transform duration-300 hover:-translate-y-0.5 hover:border-white/30",
//                 "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
//               )}
//             >
//               <span className="transition-transform duration-500 hover:rotate-45">
//                 {themeIcon}
//               </span>
//             </button>
//           </div>
//         </motion.nav>
//       )}
//     </AnimatePresence>
//   );
// };
"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { cn } from "@/lib/utils";

type NavItem = {
  name: string;
  link: string;
  icon?: React.ReactNode;
};

export const FloatingNav = ({
  navItems,
  className,
  darkMode,
  onThemeToggle,
  themeIcon,
}: {
  navItems: NavItem[];
  className?: string;
  darkMode: boolean;
  onThemeToggle: () => void;
  themeIcon: React.ReactNode;
}) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);
  const [activeSection, setActiveSection] = useState("home");

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;

    if (current < 80) {
      setVisible(true);
      return;
    }

    setVisible(current < previous);
  });

  useEffect(() => {
    const sections = navItems
      .map(({ link }) => document.querySelector<HTMLElement>(link))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top
          )[0];

        if (current) {
          setActiveSection(current.target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [navItems]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : -24,
      }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      className={cn(
        "fixed inset-x-0 top-4 z-[5000] grid w-full grid-cols-[1fr_auto_1fr] items-center px-3 sm:top-6 sm:px-6",
        className
      )}
    >
      {/* Left spacer keeps the nav pill centered */}
      <div aria-hidden="true" />

      {/* Centered Obsidian Glass Dock */}
      <nav
        aria-label="Primary navigation"
        className={cn(
          "relative flex h-12 w-[calc(100vw-6.5rem)] max-w-[600px] items-center rounded-full p-1 transition-[background-color,border-color,box-shadow] duration-300 sm:h-[54px] sm:w-[min(580px,calc(100vw-8rem))] sm:p-1.5",
          "border backdrop-blur-2xl backdrop-saturate-150",
          "border-slate-200/80 bg-white/75 shadow-[0_18px_48px_rgba(15,23,42,0.13),0_0_0_1px_rgba(255,255,255,0.65),inset_0_1px_0_rgba(255,255,255,0.95)]",
          "dark:border-white/[0.1] dark:bg-[#050608]/90 dark:shadow-[0_20px_50px_rgba(0,0,0,0.75),0_0_0_1px_rgba(255,255,255,0.03),inset_0_1px_0_rgba(255,255,255,0.14)]"
        )}
      >
        {/* Ambient top hairline reflection */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-500/30 to-transparent dark:via-cyan-300/35"
        />

        <ul className="relative flex h-full w-full items-center">
          {navItems.map((navItem) => {
            const sectionId = navItem.link.slice(1);
            const isActive = activeSection === sectionId;

            return (
              <li key={navItem.link} className="relative h-full flex-1">
                <a
                  href={navItem.link}
                  aria-label={navItem.name}
                  aria-current={isActive ? "location" : undefined}
                  title={navItem.name}
                  onClick={() => setActiveSection(sectionId)}
                  className={cn(
                    "group relative z-10 flex h-full w-full flex-col items-center justify-center gap-0.5 rounded-full px-1",
                    "transition-colors duration-200",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 dark:focus-visible:ring-cyan-400/70",
                    isActive
                      ? "text-slate-900 dark:text-white"
                      : "text-slate-500 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="liquidGlassPill"
                      aria-hidden="true"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                        mass: 0.7,
                      }}
                      className={cn(
                        "pointer-events-none absolute inset-0 -z-10 rounded-full",
                        "border border-sky-200/80 bg-gradient-to-b from-white/95 via-white/80 to-sky-100/75",
                        "shadow-[0_7px_20px_rgba(15,23,42,0.13),0_0_18px_rgba(56,189,248,0.14),inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(56,189,248,0.16)]",
                        "dark:border-white/[0.22] dark:bg-gradient-to-b dark:from-white/[0.16] dark:via-white/[0.05] dark:to-cyan-400/[0.08] dark:shadow-[0_6px_20px_rgba(0,0,0,0.55),0_0_18px_rgba(34,211,238,0.12),inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_1px_rgba(34,211,238,0.22)]"
                      )}
                    >
                      <span                       className="absolute inset-x-3 top-[1px] h-[5px] rounded-full bg-gradient-to-b from-white/90 to-transparent dark:from-white/35" />
                    </motion.span>
                  )}

                  {navItem.icon && (
                    <span
                      className={cn(
                        "flex items-center justify-center transition-transform duration-200 [&_svg]:h-3.5 [&_svg]:w-3.5 sm:[&_svg]:h-4 sm:[&_svg]:w-4",
                        isActive
                          ? "scale-105 text-sky-700 drop-shadow-[0_0_8px_rgba(14,165,233,0.28)] dark:text-white dark:drop-shadow-[0_0_8px_rgba(34,211,238,0.45)]"
                          : "group-hover:scale-105"
                      )}
                    >
                      {navItem.icon}
                    </span>
                  )}

                  <span
                    className={cn(
                      "hidden max-w-full truncate text-[10px] font-medium leading-none tracking-tight transition-all duration-200 sm:block sm:text-[10.5px]",
                      isActive
                        ? "text-slate-900 opacity-100 dark:text-white"
                        : "sm:hidden"
                    )}
                  >
                    {navItem.name}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Right-aligned Theme Toggle */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onThemeToggle}
          aria-label={
            darkMode ? "Switch to light mode" : "Switch to dark mode"
          }
          aria-pressed={darkMode}
          title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-full sm:h-[54px] sm:w-[54px]",
            "border backdrop-blur-2xl backdrop-saturate-150",
            "border-slate-200/80 bg-white/80 text-amber-600 shadow-[0_14px_36px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,0.95)]",
            "dark:border-white/[0.1] dark:bg-[#050608]/90 dark:text-amber-300 dark:shadow-[0_20px_50px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.14)]",
            "transition-all duration-200 hover:scale-105 hover:border-amber-300/50 hover:shadow-[0_0_20px_rgba(251,191,36,0.18)] active:scale-95",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/70 dark:focus-visible:ring-cyan-400/70"
          )}
        >
          <span className="transition-transform duration-300 hover:rotate-45">
            {themeIcon}
          </span>
        </button>
      </div>
    </motion.header>
  );
};