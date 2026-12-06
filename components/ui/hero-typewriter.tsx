// "use client";

// import { useEffect, useState } from "react";
// import { motion } from "motion/react";

// const lines = [
//   {
//     text: "Hi, I'm",
//   },
//   {
//     text: "Punit Kanwar Rathore",
//   },
//   {
//     text: "Senior Full-Stack Software Engineer",
//   },
//   {
//     text: "Crafting scalable digital experiences with purposeful code.",
//   },
// ];

// export function HeroTypewriter() {
//   const [lineIndex, setLineIndex] = useState(0);
//   const [charIndex, setCharIndex] = useState(0);
//   const [showButton, setShowButton] = useState(false);

//   useEffect(() => {
//     if (lineIndex >= lines.length) {
//       const timer = setTimeout(() => {
//         setShowButton(true);
//       }, 350);

//       return () => clearTimeout(timer);
//     }

//     const currentLine = lines[lineIndex];

//     if (charIndex < currentLine.text.length) {
//       const timer = setTimeout(() => {
//         setCharIndex((prev) => prev + 1);
//       }, 38);

//       return () => clearTimeout(timer);
//     }

//     const nextLineDelay = lineIndex === 0 ? 350 : 450;

//     const timer = setTimeout(() => {
//       setLineIndex((prev) => prev + 1);
//       setCharIndex(0);
//     }, nextLineDelay);

//     return () => clearTimeout(timer);
//   }, [lineIndex, charIndex]);

//   return (
//     <div className="w-full text-center">

//       {/* ========================================= */}
//       {/* HI, I'M */}
//       {/* ========================================= */}

//       {lineIndex >= 0 && (
//         <motion.p
//           initial={{
//             opacity: 0,
//             y: 10,
//           }}
//           animate={{
//             opacity: 1,
//             y: 0,
//           }}
//           className="
//             text-2xl
//             font-semibold
//             tracking-tight
//             text-white
//             drop-shadow-[0_2px_10px_rgba(0,0,0,0.25)]
//             sm:text-3xl
//           "
//         >
//           {lines[0].text.slice(
//             0,
//             lineIndex === 0
//               ? charIndex
//               : lines[0].text.length
//           )}

//           {lineIndex === 0 &&
//             charIndex < lines[0].text.length && (
//               <span
//                 className="
//                   ml-1
//                   inline-block
//                   h-6
//                   w-[2px]
//                   translate-y-1
//                   animate-pulse
//                   bg-cyan-300
//                 "
//               />
//             )}
//         </motion.p>
//       )}

//       {/* ========================================= */}
//       {/* NAME */}
//       {/* ========================================= */}

//       {lineIndex >= 1 && (
//         <motion.h1
//           initial={{
//             opacity: 0,
//             y: 15,
//             filter: "blur(8px)",
//           }}
//           animate={{
//             opacity: 1,
//             y: 0,
//             filter: "blur(0px)",
//           }}
//           transition={{
//             duration: 0.5,
//           }}
//           className="
//             mt-4
//             text-4xl
//             font-bold
//             tracking-tight
//             sm:text-5xl
//             lg:text-6xl
//           "
//         >
//           <span
//             className="
//               bg-[linear-gradient(90deg,#22d3ee_0%,#60a5fa_35%,#a78bfa_65%,#22d3ee_100%)]
//               bg-[length:250%_100%]
//               bg-clip-text
//               text-transparent
//               animate-[nameShimmer_4s_linear_infinite]
//               drop-shadow-[0_4px_14px_rgba(34,211,238,0.22)]
//             "
//           >
//             {lines[1].text.slice(
//               0,
//               lineIndex === 1
//                 ? charIndex
//                 : lines[1].text.length
//             )}
//           </span>

//           {/* Typing Cursor */}

//           {lineIndex === 1 &&
//             charIndex < lines[1].text.length && (
//               <span
//                 className="
//                   ml-1
//                   inline-block
//                   h-10
//                   w-[3px]
//                   translate-y-1
//                   animate-pulse
//                   bg-cyan-300
//                   shadow-[0_0_10px_rgba(34,211,238,0.7)]
//                   sm:h-12
//                   lg:h-14
//                 "
//               />
//             )}
//         </motion.h1>
//       )}

//       {/* ========================================= */}
//       {/* ROLE */}
//       {/* ========================================= */}

//       {lineIndex >= 2 && (
//         <motion.h2
//           initial={{
//             opacity: 0,
//             y: 15,
//           }}
//           animate={{
//             opacity: 1,
//             y: 0,
//           }}
//           transition={{
//             duration: 0.45,
//           }}
//           className="
//             mt-4
//             text-xl
//             font-semibold
//             tracking-tight
//             text-white
//             drop-shadow-[0_3px_10px_rgba(0,0,0,0.3)]
//             sm:text-2xl
//           "
//         >
//           {lines[2].text.slice(
//             0,
//             lineIndex === 2
//               ? charIndex
//               : lines[2].text.length
//           )}

//           {lineIndex === 2 &&
//             charIndex < lines[2].text.length && (
//               <span
//                 className="
//                   ml-1
//                   inline-block
//                   h-7
//                   w-[2px]
//                   translate-y-1
//                   animate-pulse
//                   bg-cyan-300
//                   shadow-[0_0_8px_rgba(34,211,238,0.6)]
//                 "
//               />
//             )}
//         </motion.h2>
//       )}

//       {/* ========================================= */}
//       {/* DESCRIPTION */}
//       {/* ========================================= */}

//       {lineIndex >= 3 && (
//         <motion.p
//           initial={{
//             opacity: 0,
//             y: 15,
//           }}
//           animate={{
//             opacity: 1,
//             y: 0,
//           }}
//           transition={{
//             duration: 0.45,
//           }}
//           className="
//             mx-auto
//             mt-5
//             max-w-2xl
//             text-base
//             font-medium
//             leading-7
//             text-white/90
//             drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]
//             sm:text-lg
//           "
//         >
//           {lines[3].text.slice(
//             0,
//             lineIndex === 3
//               ? charIndex
//               : lines[3].text.length
//           )}

//           {lineIndex === 3 &&
//             charIndex < lines[3].text.length && (
//               <span
//                 className="
//                   ml-1
//                   inline-block
//                   h-5
//                   w-[2px]
//                   translate-y-1
//                   animate-pulse
//                   bg-cyan-300
//                   shadow-[0_0_8px_rgba(34,211,238,0.6)]
//                 "
//               />
//             )}
//         </motion.p>
//       )}

//       {/* ========================================= */}
//       {/* DOWNLOAD CV */}
//       {/* ========================================= */}

//       {showButton && (
//         <motion.div
//           initial={{
//             opacity: 0,
//             y: 20,
//             scale: 0.95,
//           }}
//           animate={{
//             opacity: 1,
//             y: 0,
//             scale: 1,
//           }}
//           transition={{
//             duration: 0.5,
//           }}
//           className="mt-7"
//         >
//           <a
//             href="/Punit-Kanwar-Rathore-CV.pdf"
//             download
//             className="
//               group
//               relative
//               inline-flex
//               overflow-hidden
//               rounded-xl
//               bg-gradient-to-r
//               from-cyan-500
//               to-blue-600
//               px-6
//               py-2.5
//               text-base
//               font-semibold
//               text-white
//               shadow-lg
//               shadow-cyan-500/20
//               transition
//               duration-300
//               hover:-translate-y-1
//               hover:shadow-cyan-500/40
//             "
//           >
//             <span className="relative z-10">
//               Download CV
//             </span>

//             <span
//               className="
//                 absolute
//                 inset-0
//                 -translate-x-full
//                 bg-gradient-to-r
//                 from-transparent
//                 via-white/20
//                 to-transparent
//                 transition
//                 duration-700
//                 group-hover:translate-x-full
//               "
//             />
//           </a>
//         </motion.div>
//       )}
//     </div>
//   );
// }





// "use client";

// import { useEffect, useState } from "react";
// import { motion } from "motion/react";

// const lines = [
//   {
//     text: "Hi, I'm",
//   },
//   {
//     text: "Punit Kanwar Rathore",
//   },
//   {
//     text: "Senior Full-Stack Software Engineer",
//   },
//   {
//     text: "Crafting scalable digital experiences with purposeful code.",
//   },
// ];

// export function HeroTypewriter() {
//   const [lineIndex, setLineIndex] = useState(0);
//   const [charIndex, setCharIndex] = useState(0);
//   const [showButton, setShowButton] = useState(false);

//   useEffect(() => {
//     if (lineIndex >= lines.length) {
//       const timer = setTimeout(() => {
//         setShowButton(true);
//       }, 350);

//       return () => clearTimeout(timer);
//     }

//     const currentLine = lines[lineIndex];

//     if (charIndex < currentLine.text.length) {
//       const timer = setTimeout(() => {
//         setCharIndex((prev) => prev + 1);
//       }, 38);

//       return () => clearTimeout(timer);
//     }

//     const nextLineDelay = lineIndex === 0 ? 350 : 450;

//     const timer = setTimeout(() => {
//       setLineIndex((prev) => prev + 1);
//       setCharIndex(0);
//     }, nextLineDelay);

//     return () => clearTimeout(timer);
//   }, [lineIndex, charIndex]);

//   return (
//     <div className="w-full text-center">
//       {/* ========================================= */}
//       {/* HI, I'M */}
//       {/* ========================================= */}

//       {lineIndex >= 0 && (
//         <motion.p
//           initial={{
//             opacity: 0,
//             y: 10,
//           }}
//           animate={{
//             opacity: 1,
//             y: 0,
//           }}
//           className="
//             text-2xl
//             font-semibold
//             tracking-tight
//             text-slate-950
//             drop-shadow-[0_1px_2px_rgba(255,255,255,0.45)]
//             dark:text-white
//             dark:drop-shadow-[0_2px_10px_rgba(0,0,0,0.25)]
//             sm:text-3xl
//           "
//         >
//           {lines[0].text.slice(
//             0,
//             lineIndex === 0
//               ? charIndex
//               : lines[0].text.length
//           )}

//           {lineIndex === 0 &&
//             charIndex < lines[0].text.length && (
//               <span
//                 className="
//                   ml-1
//                   inline-block
//                   h-6
//                   w-[2px]
//                   translate-y-1
//                   animate-pulse
//                   bg-sky-900
//                   dark:bg-cyan-300
//                 "
//               />
//             )}
//         </motion.p>
//       )}

//       {/* ========================================= */}
//       {/* NAME */}
//       {/* ========================================= */}

//       {lineIndex >= 1 && (
//         <motion.h1
//           initial={{
//             opacity: 0,
//             y: 15,
//             filter: "blur(8px)",
//           }}
//           animate={{
//             opacity: 1,
//             y: 0,
//             filter: "blur(0px)",
//           }}
//           transition={{
//             duration: 0.5,
//           }}
//           className="
//             mt-4
//             text-4xl
//             font-bold
//             tracking-tight
//             sm:text-5xl
//             lg:text-6xl
//           "
//         >
//           <span
//             className="
//               bg-[linear-gradient(90deg,#082f49_0%,#0369a1_38%,#1d4ed8_70%,#082f49_100%)]
//               bg-[length:250%_100%]
//               bg-clip-text
//               text-transparent
//               animate-[nameShimmer_4s_linear_infinite]
//               drop-shadow-[0_1px_1px_rgba(255,255,255,0.35)]
//               dark:bg-[linear-gradient(90deg,#22d3ee_0%,#60a5fa_35%,#a78bfa_65%,#22d3ee_100%)]
//               dark:drop-shadow-[0_4px_14px_rgba(34,211,238,0.22)]
//             "
//           >
//             {lines[1].text.slice(
//               0,
//               lineIndex === 1
//                 ? charIndex
//                 : lines[1].text.length
//             )}
//           </span>

//           {/* Typing Cursor */}

//           {lineIndex === 1 &&
//             charIndex < lines[1].text.length && (
//               <span
//                 className="
//                   ml-1
//                   inline-block
//                   h-10
//                   w-[3px]
//                   translate-y-1
//                   animate-pulse
//                   bg-sky-900
//                   shadow-none
//                   dark:bg-cyan-300
//                   dark:shadow-[0_0_10px_rgba(34,211,238,0.7)]
//                   sm:h-12
//                   lg:h-14
//                 "
//               />
//             )}
//         </motion.h1>
//       )}

//       {/* ========================================= */}
//       {/* ROLE */}
//       {/* ========================================= */}

//       {lineIndex >= 2 && (
//         <motion.h2
//           initial={{
//             opacity: 0,
//             y: 15,
//           }}
//           animate={{
//             opacity: 1,
//             y: 0,
//           }}
//           transition={{
//             duration: 0.45,
//           }}
//           className="
//             mt-4
//             text-xl
//             font-semibold
//             tracking-tight
//             text-slate-900
//             drop-shadow-[0_1px_2px_rgba(255,255,255,0.4)]
//             dark:text-white
//             dark:drop-shadow-[0_3px_10px_rgba(0,0,0,0.3)]
//             sm:text-2xl
//           "
//         >
//           {lines[2].text.slice(
//             0,
//             lineIndex === 2
//               ? charIndex
//               : lines[2].text.length
//           )}

//           {lineIndex === 2 &&
//             charIndex < lines[2].text.length && (
//               <span
//                 className="
//                   ml-1
//                   inline-block
//                   h-7
//                   w-[2px]
//                   translate-y-1
//                   animate-pulse
//                   bg-sky-900
//                   shadow-none
//                   dark:bg-cyan-300
//                   dark:shadow-[0_0_8px_rgba(34,211,238,0.6)]
//                 "
//               />
//             )}
//         </motion.h2>
//       )}

//       {/* ========================================= */}
//       {/* DESCRIPTION */}
//       {/* ========================================= */}

//       {lineIndex >= 3 && (
//         <motion.p
//           initial={{
//             opacity: 0,
//             y: 15,
//           }}
//           animate={{
//             opacity: 1,
//             y: 0,
//           }}
//           transition={{
//             duration: 0.45,
//           }}
//           className="
//             mx-auto
//             mt-5
//             max-w-2xl
//             text-base
//             font-medium
//             leading-7
//             text-slate-900/90
//             drop-shadow-[0_1px_1px_rgba(255,255,255,0.35)]
//             dark:text-white/90
//             dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]
//             sm:text-lg
//           "
//         >
//           {lines[3].text.slice(
//             0,
//             lineIndex === 3
//               ? charIndex
//               : lines[3].text.length
//           )}

//           {lineIndex === 3 &&
//             charIndex < lines[3].text.length && (
//               <span
//                 className="
//                   ml-1
//                   inline-block
//                   h-5
//                   w-[2px]
//                   translate-y-1
//                   animate-pulse
//                   bg-sky-900
//                   shadow-none
//                   dark:bg-cyan-300
//                   dark:shadow-[0_0_8px_rgba(34,211,238,0.6)]
//                 "
//               />
//             )}
//         </motion.p>
//       )}

//       {/* ========================================= */}
//       {/* DOWNLOAD CV */}
//       {/* ========================================= */}

//       {showButton && (
//         <motion.div
//           initial={{
//             opacity: 0,
//             y: 20,
//             scale: 0.95,
//           }}
//           animate={{
//             opacity: 1,
//             y: 0,
//             scale: 1,
//           }}
//           transition={{
//             duration: 0.5,
//           }}
//           className="mt-7"
//         >
//           <a
//             href="/Punit-Kanwar-Rathore-CV.pdf"
//             download
//             className="
//               group
//               relative
//               inline-flex
//               overflow-hidden
//               rounded-xl
//               bg-gradient-to-r
//               from-sky-900
//               to-blue-800
//               px-6
//               py-2.5
//               text-base
//               font-semibold
//               text-white
//               shadow-md
//               shadow-sky-950/25
//               transition
//               duration-300
//               hover:-translate-y-1
//               hover:shadow-sky-950/35
//               dark:from-cyan-500
//               dark:to-blue-600
//               dark:shadow-cyan-500/20
//               dark:hover:shadow-cyan-500/40
//             "
//           >
//             <span className="relative z-10">
//               Download CV
//             </span>

//             <span
//               className="
//                 absolute
//                 inset-0
//                 -translate-x-full
//                 bg-gradient-to-r
//                 from-transparent
//                 via-white/20
//                 to-transparent
//                 transition
//                 duration-700
//                 group-hover:translate-x-full
//               "
//             />
//           </a>
//         </motion.div>
//       )}
//     </div>
//   );
// }













"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const lines = [
  {
    text: "Hi, I'm",
  },
  {
    text: "Punit Kanwar Rathore",
  },
  {
    text: "Full Stack Software Engineer",
  },
  {
    text: "Building maintainable web applications, backend services, and RESTful APIs.",
  },
];

export function HeroTypewriter() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    if (lineIndex >= lines.length) {
      const timer = setTimeout(() => {
        setShowButton(true);
      }, 350);

      return () => clearTimeout(timer);
    }

    const currentLine = lines[lineIndex];

    if (charIndex < currentLine.text.length) {
      const timer = setTimeout(() => {
        setCharIndex((prev) => prev + 1);
      }, 38);

      return () => clearTimeout(timer);
    }

    const nextLineDelay = lineIndex === 0 ? 350 : 450;

    const timer = setTimeout(() => {
      setLineIndex((prev) => prev + 1);
      setCharIndex(0);
    }, nextLineDelay);

    return () => clearTimeout(timer);
  }, [lineIndex, charIndex]);

  return (
    <div className="w-full text-center">
      {/* ========================================= */}
      {/* HI, I'M */}
      {/* ========================================= */}

      {lineIndex >= 0 && (
        <motion.p
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="
            text-2xl
            font-semibold
            tracking-tight
            text-slate-950
            drop-shadow-[0_1px_8px_rgba(255,255,255,0.65)]
            dark:text-white
            dark:drop-shadow-[0_2px_10px_rgba(0,0,0,0.25)]
            sm:text-3xl
          "
        >
          {lines[0].text.slice(
            0,
            lineIndex === 0
              ? charIndex
              : lines[0].text.length
          )}

          {lineIndex === 0 &&
            charIndex < lines[0].text.length && (
              <span
                className="
                  ml-1
                  inline-block
                  h-6
                  w-[2px]
                  translate-y-1
                  animate-pulse
                  bg-slate-950
                  dark:bg-cyan-300
                "
              />
            )}
        </motion.p>
      )}

      {/* ========================================= */}
      {/* NAME */}
      {/* ========================================= */}

      {lineIndex >= 1 && (
        <motion.h1
          initial={{
            opacity: 0,
            y: 15,
            filter: "blur(8px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 0.5,
          }}
          className="
            mt-4
            text-4xl
            font-bold
            tracking-tight
            sm:text-5xl
            lg:text-6xl
          "
        >
          <span
            className="
              text-slate-950
              drop-shadow-[0_2px_14px_rgba(255,255,255,0.75)]
              dark:bg-[linear-gradient(90deg,#22d3ee_0%,#60a5fa_35%,#a78bfa_65%,#22d3ee_100%)]
              dark:bg-[length:250%_100%]
              dark:bg-clip-text
              dark:text-transparent
              dark:animate-[nameShimmer_4s_linear_infinite]
              dark:drop-shadow-[0_4px_14px_rgba(34,211,238,0.22)]
            "
          >
            {lines[1].text.slice(
              0,
              lineIndex === 1
                ? charIndex
                : lines[1].text.length
            )}
          </span>

          {/* Typing Cursor */}

          {lineIndex === 1 &&
            charIndex < lines[1].text.length && (
              <span
                className="
                  ml-1
                  inline-block
                  h-10
                  w-[3px]
                  translate-y-1
                  animate-pulse
                  bg-slate-950
                  shadow-none
                  dark:bg-cyan-300
                  dark:shadow-[0_0_10px_rgba(34,211,238,0.7)]
                  sm:h-12
                  lg:h-14
                "
              />
            )}
        </motion.h1>
      )}

      {/* ========================================= */}
      {/* ROLE */}
      {/* ========================================= */}

      {lineIndex >= 2 && (
        <motion.h2
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.45,
          }}
          className="
            mt-4
            text-xl
            font-semibold
            tracking-tight
            text-slate-950
            drop-shadow-[0_1px_10px_rgba(255,255,255,0.65)]
            dark:text-white
            dark:drop-shadow-[0_3px_10px_rgba(0,0,0,0.3)]
            sm:text-2xl
          "
        >
          {lines[2].text.slice(
            0,
            lineIndex === 2
              ? charIndex
              : lines[2].text.length
          )}

          {lineIndex === 2 &&
            charIndex < lines[2].text.length && (
              <span
                className="
                  ml-1
                  inline-block
                  h-7
                  w-[2px]
                  translate-y-1
                  animate-pulse
                  bg-slate-950
                  shadow-none
                  dark:bg-cyan-300
                  dark:shadow-[0_0_8px_rgba(34,211,238,0.6)]
                "
              />
            )}
        </motion.h2>
      )}

      {/* ========================================= */}
      {/* DESCRIPTION */}
      {/* ========================================= */}

      {lineIndex >= 3 && (
        <motion.p
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.45,
          }}
          className="
            mx-auto
            mt-5
            max-w-2xl
            text-base
            font-medium
            leading-7
            text-slate-950
            drop-shadow-[0_1px_8px_rgba(255,255,255,0.6)]
            dark:text-white/90
            dark:drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]
            sm:text-lg
          "
        >
          {lines[3].text.slice(
            0,
            lineIndex === 3
              ? charIndex
              : lines[3].text.length
          )}

          {lineIndex === 3 &&
            charIndex < lines[3].text.length && (
              <span
                className="
                  ml-1
                  inline-block
                  h-5
                  w-[2px]
                  translate-y-1
                  animate-pulse
                  bg-slate-950
                  shadow-none
                  dark:bg-cyan-300
                  dark:shadow-[0_0_8px_rgba(34,211,238,0.6)]
                "
              />
            )}
        </motion.p>
      )}

      {/* ========================================= */}
      {/* DOWNLOAD CV */}
      {/* ========================================= */}

      {showButton && (
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: 0.5,
          }}
          className="mt-7"
        >
          <a
            href="/Punit-Kanwar-Rathore-CV.pdf"
            download
            className="
              group
              relative
              inline-flex
              overflow-hidden
              rounded-xl
              bg-slate-950
              px-6
              py-2.5
              text-base
              font-semibold
              text-white
              shadow-lg
              shadow-slate-950/25
              transition
              duration-300
              hover:-translate-y-1
              hover:bg-slate-900
              hover:shadow-slate-950/35
              dark:bg-gradient-to-r
              dark:from-cyan-500
              dark:to-blue-600
              dark:shadow-cyan-500/20
              dark:hover:from-cyan-500
              dark:hover:to-blue-600
              dark:hover:shadow-cyan-500/40
            "
          >
            <span className="relative z-10">
              Download CV
            </span>

            <span
              className="
                absolute
                inset-0
                -translate-x-full
                bg-gradient-to-r
                from-transparent
                via-white/20
                to-transparent
                transition
                duration-700
                group-hover:translate-x-full
              "
            />
          </a>
        </motion.div>
      )}
    </div>
  );
}