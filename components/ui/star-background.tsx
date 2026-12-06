// "use client";

// import React, { useEffect, useState } from "react";

// type Star = {
//   id: number;
//   left: number;
//   top: number;
//   size: number;
//   duration: number;
//   delay: number;
//   opacity: number;
// };

// type CloudProps = {
//   position: string;
//   width: number;
//   duration: number;
//   delay: number;
//   direction?: "left" | "right";
//   opacity?: number;
// };

// function MovingCloud({
//   position,
//   width,
//   duration,
//   delay,
//   direction = "right",
//   opacity = 1,
// }: CloudProps) {
//   const animationName =
//     direction === "left"
//       ? "cloudTravelLeft"
//       : "cloudTravelRight";

//   return (
//     <div
//       className={`absolute ${position}`}
//       style={{
//         width: `${width}px`,
//         opacity,
//         animationName,
//         animationDuration: `${duration}s`,
//         animationTimingFunction: "linear",
//         animationIterationCount: "infinite",
//         animationDelay: `${delay}s`,
//         animationFillMode: "both",
//         willChange: "transform",
//       }}
//     >
//       <img
//         src="/cute-cloud.png"
//         alt=""
//         draggable={false}
//         className="block h-auto w-full select-none"
//       />
//     </div>
//   );
// }

// export function StarBackground() {
//   const [stars, setStars] = useState<Star[]>([]);
//   const [isDark, setIsDark] = useState(true);

//   useEffect(() => {
//     const generatedStars: Star[] = Array.from(
//       { length: 120 },
//       (_, index) => ({
//         id: index,
//         left: Math.random() * 100,
//         top: Math.random() * 100,
//         size: Math.random() * 2 + 1,
//         duration: Math.random() * 2 + 1,
//         delay: Math.random() * 1,
//         opacity: Math.random() * 0.6 + 0.3,
//       })
//     );

//     setStars(generatedStars);

//     const updateTheme = () => {
//       setIsDark(
//         document.documentElement.classList.contains("dark")
//       );
//     };

//     updateTheme();

//     const observer = new MutationObserver(updateTheme);

//     observer.observe(document.documentElement, {
//       attributes: true,
//       attributeFilter: ["class"],
//     });

//     return () => {
//       observer.disconnect();
//     };
//   }, []);

//   return (
//     <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">

//       {/* ================================================= */}
//       {/* 🌙 DARK MODE */}
//       {/* ================================================= */}

//       {isDark && (
//         <div className="absolute inset-0 overflow-hidden">

//           {/* ================================================= */}
//           {/* 🌌 NIGHT SKY */}
//           {/* ================================================= */}

//           <div
//             className="
//               absolute
//               inset-0
//               bg-[radial-gradient(ellipse_at_50%_35%,#101B32_0%,#070D1B_42%,#03060D_75%,#010205_100%)]
//             "
//           />

//           {/* ================================================= */}
//           {/* 💙 DEEP BLUE ATMOSPHERE */}
//           {/* ================================================= */}

//           <div
//             className="
//               absolute
//               inset-0
//               bg-[radial-gradient(circle_at_10%_10%,rgba(59,130,246,0.10),transparent_30%)]
//             "
//           />

//           {/* ================================================= */}
//           {/* 🌙 PREMIUM CRESCENT MOON */}
//           {/* ================================================= */}

//           <div
//             className="
//               absolute
//               left-[7%]
//               top-[7%]
//               z-[3]
//               sm:left-[10%]
//               sm:top-[8%]
//             "
//           >

//             {/* ================================================= */}
//             {/* 🤍 LARGE ATMOSPHERIC GLOW */}
//             {/* ================================================= */}

//             <div
//               className="
//                 absolute
//                 -left-[185px]
//                 -top-[185px]
//                 h-[450px]
//                 w-[450px]
//                 rounded-full
//                 bg-[radial-gradient(circle,rgba(255,255,255,0.16)_0%,rgba(219,234,254,0.09)_32%,transparent_70%)]
//                 blur-[75px]
//                 animate-[moonAtmosphere_10s_ease-in-out_infinite]
//               "
//             />

//             {/* ================================================= */}
//             {/* ✨ SILVER HALO */}
//             {/* ================================================= */}

//             <div
//               className="
//                 absolute
//                 -inset-[75px]
//                 rounded-full
//                 bg-white/[0.055]
//                 blur-[48px]
//                 animate-[moonGlow_7s_ease-in-out_infinite]
//               "
//             />

//             {/* ================================================= */}
//             {/* 💙 BLUE-WHITE INNER AURA */}
//             {/* ================================================= */}

//             <div
//               className="
//                 absolute
//                 -inset-[38px]
//                 rounded-full
//                 bg-blue-100/[0.08]
//                 blur-[28px]
//               "
//             />

//             {/* ================================================= */}
//             {/* 🌙 ACTUAL CRESCENT */}
//             {/* ================================================= */}

//             <div
//               className="
//                 relative
//                 h-[88px]
//                 w-[88px]
//                 animate-[moonFloat_8s_ease-in-out_infinite]
//                 sm:h-[98px]
//                 sm:w-[98px]
//               "
//             >
//               <svg
//                 viewBox="0 0 100 100"
//                 className="
//                   h-full
//                   w-full
//                   overflow-visible
//                   drop-shadow-[0_0_10px_rgba(255,255,255,0.95)]
//                   drop-shadow-[0_0_28px_rgba(226,232,240,0.65)]
//                 "
//                 aria-hidden="true"
//               >
//                 <defs>

//                   {/* Moon silver gradient */}

//                   <radialGradient
//                     id="crescentMoonGradient"
//                     cx="30%"
//                     cy="25%"
//                     r="80%"
//                   >
//                     <stop
//                       offset="0%"
//                       stopColor="#ffffff"
//                     />

//                     <stop
//                       offset="38%"
//                       stopColor="#f8fafc"
//                     />

//                     <stop
//                       offset="70%"
//                       stopColor="#e2e8f0"
//                     />

//                     <stop
//                       offset="100%"
//                       stopColor="#aebdce"
//                     />
//                   </radialGradient>

//                   {/* Crescent mask */}

//                   <mask id="crescentMoonMask">

//                     {/* Hide everything first */}

//                     <rect
//                       x="0"
//                       y="0"
//                       width="100"
//                       height="100"
//                       fill="black"
//                     />

//                     {/* Main moon */}

//                     <circle
//                       cx="44"
//                       cy="50"
//                       r="41"
//                       fill="white"
//                     />

//                     {/* Remove the right side */}

//                     <circle
//                       cx="63"
//                       cy="42"
//                       r="39"
//                       fill="black"
//                     />

//                   </mask>
//                 </defs>

//                 {/* Crescent body */}

//                 <g mask="url(#crescentMoonMask)">

//                   <circle
//                     cx="44"
//                     cy="50"
//                     r="41"
//                     fill="url(#crescentMoonGradient)"
//                   />

//                   {/* Subtle moon craters */}

//                   <circle
//                     cx="30"
//                     cy="32"
//                     r="4"
//                     fill="#cbd5e1"
//                     opacity="0.25"
//                   />

//                   <circle
//                     cx="25"
//                     cy="55"
//                     r="3"
//                     fill="#cbd5e1"
//                     opacity="0.22"
//                   />

//                   <circle
//                     cx="35"
//                     cy="70"
//                     r="5"
//                     fill="#cbd5e1"
//                     opacity="0.20"
//                   />

//                   <circle
//                     cx="22"
//                     cy="43"
//                     r="2"
//                     fill="#94a3b8"
//                     opacity="0.20"
//                   />

//                 </g>

//                 {/* Soft silver rim */}

//                 <path
//                   d="
//                     M 43 9
//                     A 41 41 0 0 0 43 91
//                   "
//                   fill="none"
//                   stroke="rgba(255,255,255,0.55)"
//                   strokeWidth="1.5"
//                   strokeLinecap="round"
//                   opacity="0.75"
//                 />
//               </svg>
//             </div>
//           </div>

//           {/* ================================================= */}
//           {/* ⭐ STARS */}
//           {/* ================================================= */}

//           <div className="absolute inset-0">

//             {stars.map((star) => (
//               <span
//                 key={star.id}
//                 className="
//                   absolute
//                   rounded-full
//                   bg-white
//                   will-change-transform
//                   animate-[starFloat_var(--duration)_ease-in-out_infinite]
//                 "
//                 style={
//                   {
//                     left: `${star.left}%`,
//                     top: `${star.top}%`,
//                     width: `${star.size}px`,
//                     height: `${star.size}px`,
//                     opacity: star.opacity,
//                     "--duration": `${star.duration}s`,
//                     animationDelay: `${star.delay}s`,
//                   } as React.CSSProperties
//                 }
//               />
//             ))}

//             {/* ================================================= */}
//             {/* 🌠 SHOOTING STAR 1 */}
//             {/* ================================================= */}

//             <span
//               className="
//                 absolute
//                 left-[10%]
//                 top-[15%]
//                 h-px
//                 w-24
//                 rotate-[25deg]
//                 bg-gradient-to-r
//                 from-transparent
//                 via-white
//                 to-transparent
//                 opacity-0
//                 animate-[shootingStar_5s_linear_infinite]
//               "
//             />

//             {/* ================================================= */}
//             {/* 🌠 SHOOTING STAR 2 */}
//             {/* ================================================= */}

//             <span
//               className="
//                 absolute
//                 left-[60%]
//                 top-[10%]
//                 h-px
//                 w-20
//                 rotate-[25deg]
//                 bg-gradient-to-r
//                 from-transparent
//                 via-cyan-300
//                 to-transparent
//                 opacity-0
//                 animate-[shootingStar_6s_linear_infinite]
//               "
//               style={{
//                 animationDelay: "2s",
//               }}
//             />

//             {/* ================================================= */}
//             {/* 🌠 SHOOTING STAR 3 */}
//             {/* ================================================= */}

//             <span
//               className="
//                 absolute
//                 left-[40%]
//                 top-[65%]
//                 h-px
//                 w-16
//                 rotate-[25deg]
//                 bg-gradient-to-r
//                 from-transparent
//                 via-purple-300
//                 to-transparent
//                 opacity-0
//                 animate-[shootingStar_7s_linear_infinite]
//               "
//               style={{
//                 animationDelay: "4s",
//               }}
//             />

//           </div>
//         </div>
//       )}

//       {/* ================================================= */}
//       {/* ☀️ LIGHT MODE */}
//       {/* ================================================= */}

//       {!isDark && (
//         <div className="absolute inset-0 overflow-hidden">

//           {/* ================================================= */}
//           {/* 🌌 DARK BLUE SKY */}
//           {/* ================================================= */}

//           <div
//             className="
//               absolute
//               inset-0
//               bg-[linear-gradient(135deg,#010B18_0%,#01182A_22%,#022A43_45%,#033B5C_68%,#045274_100%)]
//             "
//           />

//           {/* ================================================= */}
//           {/* ☁️ SOFT CENTER ATMOSPHERE */}
//           {/* ================================================= */}

//           <div
//             className="
//               absolute
//               inset-0
//               bg-[radial-gradient(ellipse_at_50%_42%,rgba(255,255,255,0.12),transparent_48%)]
//             "
//           />

//           {/* ================================================= */}
//           {/* ☀️ SUN — SAME POSITION AS MOON */}
//           {/* ================================================= */}

//           <div
//             className="
//               absolute
//               left-[7%]
//               top-[7%]
//               z-[2]
//               sm:left-[10%]
//               sm:top-[8%]
//             "
//           >

//             {/* Sun atmosphere */}

//             <div
//               className="
//                 absolute
//                 -left-[180px]
//                 -top-[180px]
//                 h-[440px]
//                 w-[440px]
//                 rounded-full
//                 bg-yellow-200/15
//                 blur-[90px]
//                 animate-[sunAtmosphere_9s_ease-in-out_infinite]
//               "
//             />

//             {/* Golden halo */}

//             <div
//               className="
//                 absolute
//                 -inset-24
//                 rounded-full
//                 bg-yellow-300/25
//                 blur-[65px]
//                 animate-[sunGlow_7s_ease-in-out_infinite]
//               "
//             />

//             {/* Inner glow */}

//             <div
//               className="
//                 absolute
//                 -inset-10
//                 rounded-full
//                 bg-yellow-100/25
//                 blur-[35px]
//               "
//             />

//             {/* Sun */}

//             <div
//               className="
//                 relative
//                 h-[58px]
//                 w-[58px]
//                 rounded-full
//                 bg-[radial-gradient(circle_at_30%_25%,#fffde7,#fde68a_40%,#fbbf24_72%,#f97316)]
//                 shadow-[0_0_35px_rgba(253,224,71,0.8),0_0_100px_rgba(251,191,36,0.3)]
//                 animate-[sunRise_5s_ease-out_forwards]
//                 sm:h-[70px]
//                 sm:w-[70px]
//               "
//             />
//           </div>

//           {/* ================================================= */}
//           {/* ☀️ MOVING SUNLIGHT */}
//           {/* ================================================= */}

//           <div
//             className="
//               absolute
//               -left-[15%]
//               -top-[20%]
//               h-[75%]
//               w-[70%]
//               rotate-[-18deg]
//               rounded-full
//               bg-yellow-100/10
//               blur-[110px]
//               animate-[sunlightDrift_18s_ease-in-out_infinite]
//             "
//           />

//           {/* ================================================= */}
//           {/* ☁️ FAST UPPER CLOUD — LEFT → RIGHT */}
//           {/* ================================================= */}

//           <MovingCloud
//             position="left-[-220px] top-[10%]"
//             width={175}
//             duration={18}
//             delay={-3}
//             direction="right"
//             opacity={0.68}
//           />

//           {/* ================================================= */}
//           {/* ☁️ FAST UPPER CLOUD — RIGHT → LEFT */}
//           {/* ================================================= */}

//           <MovingCloud
//             position="right-[-220px] top-[15%]"
//             width={190}
//             duration={21}
//             delay={-8}
//             direction="left"
//             opacity={0.62}
//           />

//           {/* ================================================= */}
//           {/* ☁️ MIDDLE CLOUD — LEFT → RIGHT */}
//           {/* ================================================= */}

//           <MovingCloud
//             position="left-[-230px] top-[34%]"
//             width={145}
//             duration={38}
//             delay={-15}
//             direction="right"
//             opacity={0.38}
//           />

//           {/* ================================================= */}
//           {/* ☁️ MIDDLE CLOUD — RIGHT → LEFT */}
//           {/* ================================================= */}

//           <MovingCloud
//             position="right-[-230px] top-[48%]"
//             width={135}
//             duration={43}
//             delay={-24}
//             direction="left"
//             opacity={0.36}
//           />

//           {/* ================================================= */}
//           {/* ☁️ LOWER CLOUD — LEFT → RIGHT */}
//           {/* ================================================= */}

//           <MovingCloud
//             position="left-[-220px] top-[70%]"
//             width={190}
//             duration={75}
//             delay={-35}
//             direction="right"
//             opacity={0.30}
//           />

//           {/* ================================================= */}
//           {/* ☁️ LOWER CLOUD — RIGHT → LEFT */}
//           {/* ================================================= */}

//           <MovingCloud
//             position="right-[-220px] top-[76%]"
//             width={200}
//             duration={82}
//             delay={-48}
//             direction="left"
//             opacity={0.28}
//           />

//           {/* ================================================= */}
//           {/* ✨ CENTER LIGHT */}
//           {/* ================================================= */}

//           <div
//             className="
//               absolute
//               left-1/2
//               top-[28%]
//               h-[50%]
//               w-[70%]
//               -translate-x-1/2
//               rounded-full
//               bg-white/[0.035]
//               blur-[100px]
//             "
//           />

//           {/* ================================================= */}
//           {/* 🌅 HORIZON */}
//           {/* ================================================= */}

//           <div
//             className="
//               absolute
//               bottom-0
//               left-0
//               right-0
//               h-56
//               bg-gradient-to-t
//               from-sky-200/15
//               to-transparent
//             "
//           />

//         </div>
//       )}

//     </div>
//   );
// }



// "use client";

// import React, { useEffect, useState } from "react";

// type Star = {
//   id: number;
//   left: number;
//   top: number;
//   size: number;
//   duration: number;
//   delay: number;
//   opacity: number;
// };

// type CloudProps = {
//   position: string;
//   width: number;
//   duration: number;
//   delay: number;
//   direction?: "left" | "right";
//   opacity?: number;
// };

// type FlyingBirdProps = {
//   position: string;
//   scale?: number;
//   duration: number;
//   delay: number;
//   flapSpeed?: number;
//   direction?: "left" | "right";
//   colorClass?: string;
//   opacity?: number;
// };

// function MovingCloud({
//   position,
//   width,
//   duration,
//   delay,
//   direction = "right",
//   opacity = 1,
// }: CloudProps) {
//   const animationName =
//     direction === "left" ? "cloudTravelLeft" : "cloudTravelRight";

//   return (
//     <div
//       className={`absolute ${position}`}
//       style={{
//         width: `${width}px`,
//         opacity,
//         animationName,
//         animationDuration: `${duration}s`,
//         animationTimingFunction: "linear",
//         animationIterationCount: "infinite",
//         animationDelay: `${delay}s`,
//         animationFillMode: "both",
//         willChange: "transform",
//       }}
//     >
//       <div className="relative animate-[cloudBob_6s_ease-in-out_infinite]">
//         <div
//           className="
//             pointer-events-none
//             absolute
//             inset-x-2
//             -top-1
//             h-3/4
//             rounded-full
//             bg-sky-100/35
//             blur-md
//           "
//         />
//         <img
//           src="/cute-cloud.png"
//           alt=""
//           draggable={false}
//           className="
//             relative
//             block
//             h-auto
//             w-full
//             select-none
//             brightness-105
//             contrast-105
//             drop-shadow-[0_14px_26px_rgba(3,105,161,0.32)]
//           "
//         />
//       </div>
//     </div>
//   );
// }

// function FlyingBird({
//   position,
//   scale = 1,
//   duration,
//   delay,
//   flapSpeed = 0.75,
//   direction = "right",
//   colorClass = "text-slate-900",
//   opacity = 0.85,
// }: FlyingBirdProps) {
//   const flightAnimation =
//     direction === "left" ? "birdFlyLeft" : "birdFlyRight";
//   const flipX = direction === "left" ? -1 : 1;

//   return (
//     <div
//       className={`pointer-events-none absolute ${position}`}
//       style={{
//         opacity,
//         animationName: flightAnimation,
//         animationDuration: `${duration}s`,
//         animationTimingFunction: "linear",
//         animationIterationCount: "infinite",
//         animationDelay: `${delay}s`,
//         animationFillMode: "both",
//         willChange: "transform",
//       }}
//     >
//       <div
//         className="animate-[birdGlide_4.5s_ease-in-out_infinite]"
//         style={{
//           transform: `scale(${scale * flipX}, ${scale})`,
//         }}
//       >
//         <svg
//           width="54"
//           height="28"
//           viewBox="0 0 54 28"
//           fill="none"
//           aria-hidden="true"
//           className={`overflow-visible ${colorClass} drop-shadow-[0_4px_10px_rgba(2,132,199,0.28)]`}
//         >
//           <g
//             style={{
//               transformOrigin: "27px 15px",
//               animation: `wingFlapLeft ${flapSpeed}s ease-in-out infinite`,
//             }}
//           >
//             <path
//               d="M27 15 C20 8, 10 5, 2 11 C8 12, 16 14, 27 17 Z"
//               fill="currentColor"
//             />
//           </g>

//           <g
//             style={{
//               transformOrigin: "27px 15px",
//               animation: `wingFlapRight ${flapSpeed}s ease-in-out infinite`,
//             }}
//           >
//             <path
//               d="M27 15 C34 8, 44 5, 52 11 C46 12, 38 14, 27 17 Z"
//               fill="currentColor"
//             />
//           </g>

//           <path
//             d="M22 15 C25 13.5, 30 13.5, 34 15.2 L39 16.2 L34 17.3 C30 18.6, 25 18.4, 22 17 L15 19.5 L18 16 Z"
//             fill="currentColor"
//           />
//         </svg>
//       </div>
//     </div>
//   );
// }

// export function StarBackground() {
//   const [stars, setStars] = useState<Star[]>([]);
//   const [isDark, setIsDark] = useState(true);

//   useEffect(() => {
//     const generatedStars: Star[] = Array.from(
//       { length: 120 },
//       (_, index) => ({
//         id: index,
//         left: Math.random() * 100,
//         top: Math.random() * 100,
//         size: Math.random() * 2 + 1,
//         duration: Math.random() * 2 + 1,
//         delay: Math.random() * 1,
//         opacity: Math.random() * 0.6 + 0.3,
//       })
//     );

//     setStars(generatedStars);

//     const updateTheme = () => {
//       setIsDark(document.documentElement.classList.contains("dark"));
//     };

//     updateTheme();

//     const observer = new MutationObserver(updateTheme);

//     observer.observe(document.documentElement, {
//       attributes: true,
//       attributeFilter: ["class"],
//     });

//     return () => {
//       observer.disconnect();
//     };
//   }, []);

//   return (
//     <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
//       <style jsx>{`
//         @keyframes cloudBob {
//           0%,
//           100% {
//             transform: translateY(0px);
//           }
//           50% {
//             transform: translateY(-7px);
//           }
//         }

//         @keyframes birdFlyRight {
//           0% {
//             transform: translateX(-140px) translateY(0px);
//           }
//           50% {
//             transform: translateX(55vw) translateY(-16px);
//           }
//           100% {
//             transform: translateX(115vw) translateY(4px);
//           }
//         }

//         @keyframes birdFlyLeft {
//           0% {
//             transform: translateX(115vw) translateY(0px);
//           }
//           50% {
//             transform: translateX(45vw) translateY(-14px);
//           }
//           100% {
//             transform: translateX(-140px) translateY(6px);
//           }
//         }

//         @keyframes birdGlide {
//           0%,
//           100% {
//             margin-top: 0px;
//           }
//           50% {
//             margin-top: -8px;
//           }
//         }

//         @keyframes wingFlapLeft {
//           0%,
//           100% {
//             transform: rotate(0deg);
//           }
//           50% {
//             transform: rotate(-32deg);
//           }
//         }

//         @keyframes wingFlapRight {
//           0%,
//           100% {
//             transform: rotate(0deg);
//           }
//           50% {
//             transform: rotate(32deg);
//           }
//         }
//       `}</style>

//       {/* ================================================= */}
//       {/* DARK MODE                                         */}
//       {/* ================================================= */}
//       {isDark && (
//         <div className="absolute inset-0 overflow-hidden">
//           <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#101B32_0%,#070D1B_42%,#03060D_75%,#010205_100%)]" />
//           <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(59,130,246,0.10),transparent_30%)]" />

//           {/* CRESCENT MOON */}
//           <div className="absolute left-[7%] top-[7%] z-[3] sm:left-[10%] sm:top-[8%]">
//             <div className="absolute -left-[185px] -top-[185px] h-[450px] w-[450px] animate-[moonAtmosphere_10s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.16)_0%,rgba(219,234,254,0.09)_32%,transparent_70%)] blur-[75px]" />
//             <div className="absolute -inset-[75px] animate-[moonGlow_7s_ease-in-out_infinite] rounded-full bg-white/[0.055] blur-[48px]" />
//             <div className="absolute -inset-[38px] rounded-full bg-blue-100/[0.08] blur-[28px]" />

//             <div className="relative h-[88px] w-[88px] animate-[moonFloat_8s_ease-in-out_infinite] sm:h-[98px] sm:w-[98px]">
//               <svg
//                 viewBox="0 0 100 100"
//                 className="h-full w-full overflow-visible drop-shadow-[0_0_10px_rgba(255,255,255,0.95)] drop-shadow-[0_0_28px_rgba(226,232,240,0.65)]"
//                 aria-hidden="true"
//               >
//                 <defs>
//                   <radialGradient
//                     id="crescentMoonGradient"
//                     cx="30%"
//                     cy="25%"
//                     r="80%"
//                   >
//                     <stop offset="0%" stopColor="#ffffff" />
//                     <stop offset="38%" stopColor="#f8fafc" />
//                     <stop offset="70%" stopColor="#e2e8f0" />
//                     <stop offset="100%" stopColor="#aebdce" />
//                   </radialGradient>

//                   <mask id="crescentMoonMask">
//                     <rect x="0" y="0" width="100" height="100" fill="black" />
//                     <circle cx="44" cy="50" r="41" fill="white" />
//                     <circle cx="63" cy="42" r="39" fill="black" />
//                   </mask>
//                 </defs>

//                 <g mask="url(#crescentMoonMask)">
//                   <circle
//                     cx="44"
//                     cy="50"
//                     r="41"
//                     fill="url(#crescentMoonGradient)"
//                   />
//                   <circle cx="30" cy="32" r="4" fill="#cbd5e1" opacity="0.25" />
//                   <circle cx="25" cy="55" r="3" fill="#cbd5e1" opacity="0.22" />
//                   <circle cx="35" cy="70" r="5" fill="#cbd5e1" opacity="0.20" />
//                   <circle cx="22" cy="43" r="2" fill="#94a3b8" opacity="0.20" />
//                 </g>

//                 <path
//                   d="M 43 9 A 41 41 0 0 0 43 91"
//                   fill="none"
//                   stroke="rgba(255,255,255,0.55)"
//                   strokeWidth="1.5"
//                   strokeLinecap="round"
//                   opacity="0.75"
//                 />
//               </svg>
//             </div>
//           </div>

//           {/* STARS */}
//           <div className="absolute inset-0">
//             {stars.map((star) => (
//               <span
//                 key={star.id}
//                 className="absolute animate-[starFloat_var(--duration)_ease-in-out_infinite] rounded-full bg-white will-change-transform"
//                 style={
//                   {
//                     left: `${star.left}%`,
//                     top: `${star.top}%`,
//                     width: `${star.size}px`,
//                     height: `${star.size}px`,
//                     opacity: star.opacity,
//                     "--duration": `${star.duration}s`,
//                     animationDelay: `${star.delay}s`,
//                   } as React.CSSProperties
//                 }
//               />
//             ))}

//             <span className="absolute left-[10%] top-[15%] h-px w-24 rotate-[25deg] animate-[shootingStar_5s_linear_infinite] bg-gradient-to-r from-transparent via-white to-transparent opacity-0" />
//             <span
//               className="absolute left-[60%] top-[10%] h-px w-20 rotate-[25deg] animate-[shootingStar_6s_linear_infinite] bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-0"
//               style={{ animationDelay: "2s" }}
//             />
//             <span
//               className="absolute left-[40%] top-[65%] h-px w-16 rotate-[25deg] animate-[shootingStar_7s_linear_infinite] bg-gradient-to-r from-transparent via-purple-300 to-transparent opacity-0"
//               style={{ animationDelay: "4s" }}
//             />
//           </div>
//         </div>
//       )}

//       {/* ================================================= */}
//       {/* SKY BLUE LIGHT MODE (NO PINK)                     */}
//       {/* ================================================= */}
//       {!isDark && (
//         <div className="absolute inset-0 overflow-hidden">
//           <div className="absolute inset-0 bg-[linear-gradient(135deg,#072f4f_0%,#0c5a8a_32%,#0ea5e9_66%,#7dd3fc_100%)]" />
//           <div className="absolute -right-[10%] top-[6%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(186,230,253,0.34)_0%,rgba(56,189,248,0.16)_48%,transparent_72%)] blur-[90px]" />
//           <div className="absolute bottom-[-14%] left-[18%] h-[460px] w-[700px] rounded-full bg-[radial-gradient(circle,rgba(224,242,254,0.28)_0%,rgba(125,211,252,0.14)_52%,transparent_75%)] blur-[100px]" />
//           <div className="absolute -left-[10%] -top-[25%] h-[120%] w-[48%] rotate-[22deg] bg-gradient-to-b from-sky-100/[0.16] via-white/[0.04] to-transparent blur-2xl" />

//           {/* SUN */}
//           <div className="absolute left-[7%] top-[7%] z-[2] sm:left-[10%] sm:top-[8%]">
//             <div className="absolute -left-[180px] -top-[180px] h-[440px] w-[440px] animate-[sunAtmosphere_9s_ease-in-out_infinite] rounded-full bg-amber-200/25 blur-[95px]" />
//             <div className="absolute -inset-24 animate-[sunGlow_7s_ease-in-out_infinite] rounded-full bg-yellow-200/35 blur-[65px]" />
//             <div className="absolute -inset-10 rounded-full bg-amber-100/40 blur-[32px]" />
//             <div className="relative h-[62px] w-[62px] animate-[sunRise_5s_ease-out_forwards] rounded-full bg-[radial-gradient(circle_at_30%_25%,#ffffff,#fef08a_38%,#fbbf24_72%,#f59e0b)] shadow-[0_0_40px_rgba(253,224,71,0.95),0_0_115px_rgba(251,191,36,0.55)] sm:h-[74px] sm:w-[74px]" />
//           </div>

//           <div className="absolute -left-[15%] -top-[20%] h-[75%] w-[70%] rotate-[-18deg] animate-[sunlightDrift_18s_ease-in-out_infinite] rounded-full bg-sky-100/15 blur-[110px]" />

//           {/* FLYING CROW & BIRDS */}
//           <FlyingBird
//             position="top-[14%]"
//             scale={1.15}
//             duration={19}
//             delay={-3}
//             flapSpeed={0.62}
//             direction="right"
//             colorClass="text-slate-950"
//             opacity={0.9}
//           />
//           <FlyingBird
//             position="top-[20%]"
//             scale={0.78}
//             duration={24}
//             delay={-8}
//             flapSpeed={0.55}
//             direction="right"
//             colorClass="text-slate-900"
//             opacity={0.72}
//           />
//           <FlyingBird
//             position="top-[27%]"
//             scale={0.65}
//             duration={28}
//             delay={-14}
//             flapSpeed={0.5}
//             direction="right"
//             colorClass="text-sky-950"
//             opacity={0.62}
//           />
//           <FlyingBird
//             position="top-[71%]"
//             scale={0.85}
//             duration={25}
//             delay={-6}
//             flapSpeed={0.58}
//             direction="left"
//             colorClass="text-slate-900"
//             opacity={0.75}
//           />

//           {/* DRIFTING CLOUDS */}
//           <MovingCloud
//             position="left-[-220px] top-[5%]"
//             width={155}
//             duration={26}
//             delay={-4}
//             direction="right"
//             opacity={0.85}
//           />
//           <MovingCloud
//             position="right-[-220px] top-[11%]"
//             width={170}
//             duration={30}
//             delay={-12}
//             direction="left"
//             opacity={0.78}
//           />
//           <MovingCloud
//             position="left-[-220px] top-[77%]"
//             width={165}
//             duration={46}
//             delay={-18}
//             direction="right"
//             opacity={0.72}
//           />
//           <MovingCloud
//             position="right-[-220px] top-[83%]"
//             width={180}
//             duration={54}
//             delay={-28}
//             direction="left"
//             opacity={0.65}
//           />

//           <div className="pointer-events-none absolute inset-x-0 top-[24%] mx-auto h-[45%] w-full max-w-3xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(7,47,79,0.42)_0%,rgba(7,47,79,0.16)_58%,transparent_80%)] blur-xl" />
//           <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-sky-100/25 via-sky-200/[0.08] to-transparent" />
//         </div>
//       )}
//     </div>
//   );
// }













// "use client";

// import React, { useEffect, useState } from "react";

// type Star = {
//   id: number;
//   left: number;
//   top: number;
//   size: number;
//   duration: number;
//   delay: number;
//   opacity: number;
// };

// type CloudProps = {
//   position: string;
//   width: number;
//   duration: number;
//   delay: number;
//   direction?: "left" | "right";
//   opacity?: number;
// };

// type FlyingBirdProps = {
//   position: string;
//   scale?: number;
//   duration: number;
//   delay: number;
//   flapSpeed?: number;
//   direction?: "left" | "right";
//   colorClass?: string;
//   opacity?: number;
// };

// function MovingCloud({
//   position,
//   width,
//   duration,
//   delay,
//   direction = "right",
//   opacity = 1,
// }: CloudProps) {
//   const animationName =
//     direction === "left" ? "cloudTravelLeft" : "cloudTravelRight";

//   return (
//     <div
//       className={`absolute ${position}`}
//       style={{
//         width: `${width}px`,
//         opacity,
//         animationName,
//         animationDuration: `${duration}s`,
//         animationTimingFunction: "linear",
//         animationIterationCount: "infinite",
//         animationDelay: `${delay}s`,
//         animationFillMode: "both",
//         willChange: "transform",
//       }}
//     >
//       <div className="animate-[cloudBob_6s_ease-in-out_infinite]">
//         <img
//           src="/cute-cloud.png"
//           alt=""
//           draggable={false}
//           className="block h-auto w-full select-none"
//         />
//       </div>
//     </div>
//   );
// }

// function FlyingBird({
//   position,
//   scale = 1,
//   duration,
//   delay,
//   flapSpeed = 0.72,
//   direction = "right",
//   colorClass = "text-slate-900",
//   opacity = 0.85,
// }: FlyingBirdProps) {
//   const flightAnimation =
//     direction === "left" ? "birdFlyLeft" : "birdFlyRight";
//   const flipX = direction === "left" ? -1 : 1;

//   return (
//     <div
//       className={`pointer-events-none absolute ${position}`}
//       style={{
//         opacity,
//         animationName: flightAnimation,
//         animationDuration: `${duration}s`,
//         animationTimingFunction: "linear",
//         animationIterationCount: "infinite",
//         animationDelay: `${delay}s`,
//         animationFillMode: "both",
//         willChange: "transform",
//       }}
//     >
//       <div
//         className="animate-[birdGlide_4.5s_ease-in-out_infinite]"
//         style={{
//           transform: `scale(${scale * flipX}, ${scale})`,
//         }}
//       >
//         {/* Classic M-shaped bird silhouette (no sharp crow beak/tail) */}
//         <svg
//           width="52"
//           height="24"
//           viewBox="0 0 52 24"
//           fill="none"
//           aria-hidden="true"
//           className={`overflow-visible ${colorClass}`}
//         >
//           <g
//             style={{
//               transformOrigin: "26px 14px",
//               animation: `wingFlapLeft ${flapSpeed}s ease-in-out infinite`,
//             }}
//           >
//             <path
//               d="M26 14 C19 6, 10 5, 2 12 C9 9, 17 10, 26 16 Z"
//               fill="currentColor"
//             />
//           </g>

//           <g
//             style={{
//               transformOrigin: "26px 14px",
//               animation: `wingFlapRight ${flapSpeed}s ease-in-out infinite`,
//             }}
//           >
//             <path
//               d="M26 14 C33 6, 42 5, 50 12 C43 9, 35 10, 26 16 Z"
//               fill="currentColor"
//             />
//           </g>
//         </svg>
//       </div>
//     </div>
//   );
// }

// export function StarBackground() {
//   const [stars, setStars] = useState<Star[]>([]);
//   const [isDark, setIsDark] = useState(true);

//   useEffect(() => {
//     const generatedStars: Star[] = Array.from(
//       { length: 120 },
//       (_, index) => ({
//         id: index,
//         left: Math.random() * 100,
//         top: Math.random() * 100,
//         size: Math.random() * 2 + 1,
//         duration: Math.random() * 2 + 1,
//         delay: Math.random() * 1,
//         opacity: Math.random() * 0.6 + 0.3,
//       })
//     );

//     setStars(generatedStars);

//     const updateTheme = () => {
//       setIsDark(document.documentElement.classList.contains("dark"));
//     };

//     updateTheme();

//     const observer = new MutationObserver(updateTheme);

//     observer.observe(document.documentElement, {
//       attributes: true,
//       attributeFilter: ["class"],
//     });

//     return () => {
//       observer.disconnect();
//     };
//   }, []);

//   return (
//     <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
//       <style jsx>{`
//         @keyframes cloudBob {
//           0%,
//           100% {
//             transform: translateY(0px);
//           }
//           50% {
//             transform: translateY(-7px);
//           }
//         }

//         @keyframes birdFlyRight {
//           0% {
//             transform: translateX(-140px) translateY(0px);
//           }
//           50% {
//             transform: translateX(55vw) translateY(-16px);
//           }
//           100% {
//             transform: translateX(115vw) translateY(4px);
//           }
//         }

//         @keyframes birdFlyLeft {
//           0% {
//             transform: translateX(115vw) translateY(0px);
//           }
//           50% {
//             transform: translateX(45vw) translateY(-14px);
//           }
//           100% {
//             transform: translateX(-140px) translateY(6px);
//           }
//         }

//         @keyframes birdGlide {
//           0%,
//           100% {
//             margin-top: 0px;
//           }
//           50% {
//             margin-top: -8px;
//           }
//         }

//         @keyframes wingFlapLeft {
//           0%,
//           100% {
//             transform: rotate(0deg);
//           }
//           50% {
//             transform: rotate(-30deg);
//           }
//         }

//         @keyframes wingFlapRight {
//           0%,
//           100% {
//             transform: rotate(0deg);
//           }
//           50% {
//             transform: rotate(30deg);
//           }
//         }
//       `}</style>

//       {/* ================================================= */}
//       {/* DARK MODE                                         */}
//       {/* ================================================= */}
//       {isDark && (
//         <div className="absolute inset-0 overflow-hidden">
//           <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#101B32_0%,#070D1B_42%,#03060D_75%,#010205_100%)]" />
//           <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(59,130,246,0.10),transparent_30%)]" />

//           {/* CRESCENT MOON */}
//           <div className="absolute left-[7%] top-[7%] z-[3] sm:left-[10%] sm:top-[8%]">
//             <div className="absolute -left-[185px] -top-[185px] h-[450px] w-[450px] animate-[moonAtmosphere_10s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.16)_0%,rgba(219,234,254,0.09)_32%,transparent_70%)] blur-[75px]" />
//             <div className="absolute -inset-[75px] animate-[moonGlow_7s_ease-in-out_infinite] rounded-full bg-white/[0.055] blur-[48px]" />
//             <div className="absolute -inset-[38px] rounded-full bg-blue-100/[0.08] blur-[28px]" />

//             <div className="relative h-[88px] w-[88px] animate-[moonFloat_8s_ease-in-out_infinite] sm:h-[98px] sm:w-[98px]">
//               <svg
//                 viewBox="0 0 100 100"
//                 className="h-full w-full overflow-visible drop-shadow-[0_0_10px_rgba(255,255,255,0.95)] drop-shadow-[0_0_28px_rgba(226,232,240,0.65)]"
//                 aria-hidden="true"
//               >
//                 <defs>
//                   <radialGradient
//                     id="crescentMoonGradient"
//                     cx="30%"
//                     cy="25%"
//                     r="80%"
//                   >
//                     <stop offset="0%" stopColor="#ffffff" />
//                     <stop offset="38%" stopColor="#f8fafc" />
//                     <stop offset="70%" stopColor="#e2e8f0" />
//                     <stop offset="100%" stopColor="#aebdce" />
//                   </radialGradient>

//                   <mask id="crescentMoonMask">
//                     <rect x="0" y="0" width="100" height="100" fill="black" />
//                     <circle cx="44" cy="50" r="41" fill="white" />
//                     <circle cx="63" cy="42" r="39" fill="black" />
//                   </mask>
//                 </defs>

//                 <g mask="url(#crescentMoonMask)">
//                   <circle
//                     cx="44"
//                     cy="50"
//                     r="41"
//                     fill="url(#crescentMoonGradient)"
//                   />
//                   <circle cx="30" cy="32" r="4" fill="#cbd5e1" opacity="0.25" />
//                   <circle cx="25" cy="55" r="3" fill="#cbd5e1" opacity="0.22" />
//                   <circle cx="35" cy="70" r="5" fill="#cbd5e1" opacity="0.20" />
//                   <circle cx="22" cy="43" r="2" fill="#94a3b8" opacity="0.20" />
//                 </g>

//                 <path
//                   d="M 43 9 A 41 41 0 0 0 43 91"
//                   fill="none"
//                   stroke="rgba(255,255,255,0.55)"
//                   strokeWidth="1.5"
//                   strokeLinecap="round"
//                   opacity="0.75"
//                 />
//               </svg>
//             </div>
//           </div>

//           {/* STARS */}
//           <div className="absolute inset-0">
//             {stars.map((star) => (
//               <span
//                 key={star.id}
//                 className="absolute animate-[starFloat_var(--duration)_ease-in-out_infinite] rounded-full bg-white will-change-transform"
//                 style={
//                   {
//                     left: `${star.left}%`,
//                     top: `${star.top}%`,
//                     width: `${star.size}px`,
//                     height: `${star.size}px`,
//                     opacity: star.opacity,
//                     "--duration": `${star.duration}s`,
//                     animationDelay: `${star.delay}s`,
//                   } as React.CSSProperties
//                 }
//               />
//             ))}

//             <span className="absolute left-[10%] top-[15%] h-px w-24 rotate-[25deg] animate-[shootingStar_5s_linear_infinite] bg-gradient-to-r from-transparent via-white to-transparent opacity-0" />
//             <span
//               className="absolute left-[60%] top-[10%] h-px w-20 rotate-[25deg] animate-[shootingStar_6s_linear_infinite] bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-0"
//               style={{ animationDelay: "2s" }}
//             />
//             <span
//               className="absolute left-[40%] top-[65%] h-px w-16 rotate-[25deg] animate-[shootingStar_7s_linear_infinite] bg-gradient-to-r from-transparent via-purple-300 to-transparent opacity-0"
//               style={{ animationDelay: "4s" }}
//             />
//           </div>
//         </div>
//       )}

//       {/* ================================================= */}
//       {/* SKY BLUE LIGHT MODE                               */}
//       {/* ================================================= */}
//       {!isDark && (
//         <div className="absolute inset-0 overflow-hidden">
//           <div className="absolute inset-0 bg-[linear-gradient(135deg,#072f4f_0%,#0c5a8a_32%,#0ea5e9_66%,#7dd3fc_100%)]" />
//           <div className="absolute -right-[10%] top-[6%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(186,230,253,0.34)_0%,rgba(56,189,248,0.16)_48%,transparent_72%)] blur-[90px]" />
//           <div className="absolute bottom-[-14%] left-[18%] h-[460px] w-[700px] rounded-full bg-[radial-gradient(circle,rgba(224,242,254,0.28)_0%,rgba(125,211,252,0.14)_52%,transparent_75%)] blur-[100px]" />
//           <div className="absolute -left-[10%] -top-[25%] h-[120%] w-[48%] rotate-[22deg] bg-gradient-to-b from-sky-100/[0.16] via-white/[0.04] to-transparent blur-2xl" />

//           {/* SUN */}
//           <div className="absolute left-[7%] top-[7%] z-[2] sm:left-[10%] sm:top-[8%]">
//             <div className="absolute -left-[180px] -top-[180px] h-[440px] w-[440px] animate-[sunAtmosphere_9s_ease-in-out_infinite] rounded-full bg-amber-200/25 blur-[95px]" />
//             <div className="absolute -inset-24 animate-[sunGlow_7s_ease-in-out_infinite] rounded-full bg-yellow-200/35 blur-[65px]" />
//             <div className="absolute -inset-10 rounded-full bg-amber-100/40 blur-[32px]" />
//             <div className="relative h-[62px] w-[62px] animate-[sunRise_5s_ease-out_forwards] rounded-full bg-[radial-gradient(circle_at_30%_25%,#ffffff,#fef08a_38%,#fbbf24_72%,#f59e0b)] shadow-[0_0_40px_rgba(253,224,71,0.95),0_0_115px_rgba(251,191,36,0.55)] sm:h-[74px] sm:w-[74px]" />
//           </div>

//           <div className="absolute -left-[15%] -top-[20%] h-[75%] w-[70%] rotate-[-18deg] animate-[sunlightDrift_18s_ease-in-out_infinite] rounded-full bg-sky-100/15 blur-[110px]" />

//           {/* FLYING BIRDS */}
//           <FlyingBird
//             position="top-[14%]"
//             scale={1.05}
//             duration={19}
//             delay={-3}
//             flapSpeed={0.68}
//             direction="right"
//             colorClass="text-slate-900"
//             opacity={0.85}
//           />
//           <FlyingBird
//             position="top-[20%]"
//             scale={0.78}
//             duration={24}
//             delay={-8}
//             flapSpeed={0.58}
//             direction="right"
//             colorClass="text-slate-900"
//             opacity={0.72}
//           />
//           <FlyingBird
//             position="top-[27%]"
//             scale={0.65}
//             duration={28}
//             delay={-14}
//             flapSpeed={0.52}
//             direction="right"
//             colorClass="text-sky-950"
//             opacity={0.62}
//           />
//           <FlyingBird
//             position="top-[71%]"
//             scale={0.85}
//             duration={25}
//             delay={-6}
//             flapSpeed={0.6}
//             direction="left"
//             colorClass="text-slate-900"
//             opacity={0.75}
//           />

//           {/* DRIFTING CLOUDS (NO EXTRA HIGHLIGHT OR BORDER) */}
//           <MovingCloud
//             position="left-[-220px] top-[5%]"
//             width={155}
//             duration={26}
//             delay={-4}
//             direction="right"
//             opacity={0.85}
//           />
//           <MovingCloud
//             position="right-[-220px] top-[11%]"
//             width={170}
//             duration={30}
//             delay={-12}
//             direction="left"
//             opacity={0.78}
//           />
//           <MovingCloud
//             position="left-[-220px] top-[77%]"
//             width={165}
//             duration={46}
//             delay={-18}
//             direction="right"
//             opacity={0.72}
//           />
//           <MovingCloud
//             position="right-[-220px] top-[83%]"
//             width={180}
//             duration={54}
//             delay={-28}
//             direction="left"
//             opacity={0.65}
//           />

//           <div className="pointer-events-none absolute inset-x-0 top-[24%] mx-auto h-[45%] w-full max-w-3xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(7,47,79,0.42)_0%,rgba(7,47,79,0.16)_58%,transparent_80%)] blur-xl" />
//           <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-sky-100/25 via-sky-200/[0.08] to-transparent" />
//         </div>
//       )}
//     </div>
//   );
// }





// "use client";

// import React, { useState } from "react";
// import Image from "next/image";
// import Navbar from "@/components/ui/Navbar";
// import { StarBackground } from "@/components/ui/star-background";
// import { HeroTypewriter } from "@/components/ui/hero-typewriter";

// const SKILLS = [
//   {
//     name: "React & TypeScript",
//     category: "Frontend & Portals",
//     icon: "⚛️",
//     hoverClass: "hover:border-blue-500/50 hover:bg-blue-500/10",
//   },
//   {
//     name: "Node.js & Express",
//     category: "Backend & REST APIs",
//     icon: "🟢",
//     hoverClass: "hover:border-emerald-500/50 hover:bg-emerald-500/10",
//   },
//   {
//     name: "PostgreSQL & SQL",
//     category: "Databases",
//     icon: "🗄️",
//     hoverClass: "hover:border-cyan-500/50 hover:bg-cyan-500/10",
//   },
//   {
//     name: "HubSpot CRM",
//     category: "CRM & Pipelines",
//     icon: "🔶",
//     hoverClass: "hover:border-orange-500/50 hover:bg-orange-500/10",
//   },
//   {
//     name: "n8n Automation",
//     category: "Workflow Pipelines",
//     icon: "⚡",
//     hoverClass: "hover:border-purple-500/50 hover:bg-purple-500/10",
//   },
//   {
//     name: "Zuper FSM",
//     category: "Field Service Sync",
//     icon: "🛠️",
//     hoverClass: "hover:border-indigo-500/50 hover:bg-indigo-500/10",
//   },
//   {
//     name: "Webhooks & OAuth 2.0",
//     category: "API Security & Sync",
//     icon: "🔐",
//     hoverClass: "hover:border-pink-500/50 hover:bg-pink-500/10",
//   },
//   {
//     name: "Stripe & QuickBooks",
//     category: "Automated Billing",
//     icon: "💳",
//     hoverClass: "hover:border-teal-500/50 hover:bg-teal-500/10",
//   },
// ];

// const CERTIFICATIONS = [
//   {
//     title: "MBA — Human Resource Management",
//     provider: "MIT College, Pune",
//     description:
//       "Postgraduate degree combining organizational strategy, stakeholder alignment, and operational leadership.",
//     year: "2020 – 2022",
//     icon: "🎓",
//     iconBg: "bg-purple-500/15",
//     providerColor: "text-purple-600 dark:text-purple-400",
//     hoverBorder: "hover:border-purple-500/50",
//   },
//   {
//     title: "B.Tech — Electrical & Electronics Engineering",
//     provider: "Jodhpur Institute of Engineering & Technology",
//     description:
//       "Foundational engineering training in systems thinking, structured debugging, and technical problem-solving.",
//     year: "2012 – 2016",
//     icon: "⚙️",
//     iconBg: "bg-blue-500/15",
//     providerColor: "text-blue-600 dark:text-blue-400",
//     hoverBorder: "hover:border-blue-500/50",
//   },
//   {
//     title: "System Architecture & API Integrations",
//     provider: "Production & Ecosystem Ownership",
//     description:
//       "Hands-on experience auditing 50+ n8n workflows, enforcing HubSpot as source of truth, and securing APIs.",
//     year: "2022 – 2026",
//     icon: "🚀",
//     iconBg: "bg-cyan-500/15",
//     providerColor: "text-cyan-700 dark:text-cyan-400",
//     hoverBorder: "hover:border-cyan-500/50",
//   },
// ];

// const PROJECTS = [
//   {
//     label: "CRM & Automation",
//     title: "HubSpot, Zuper FSM & n8n Modernization",
//     description:
//       "Consolidated 50+ legacy n8n workflows into modular real-time pipelines syncing HubSpot CRM with Zuper FSM, backed by retries, RBAC, and alerting.",
//     icon: "⚡",
//     bannerClass: "from-blue-500/25 via-indigo-500/15 to-purple-500/25",
//     labelColor: "text-blue-600 dark:text-blue-400",
//     hoverBorder: "hover:border-blue-500/50",
//     demoUrl: "#contact",
//     githubUrl: "#contact",
//     tags: [
//       { name: "HubSpot CRM", className: "bg-blue-500/15 text-blue-700 dark:text-blue-300" },
//       { name: "n8n & Zuper FSM", className: "bg-purple-500/15 text-purple-700 dark:text-purple-300" },
//       { name: "TypeScript / OAuth", className: "bg-cyan-500/15 text-cyan-800 dark:text-cyan-300" },
//     ],
//   },
//   {
//     label: "Full-Stack Platform",
//     title: "Self-Service Portal & Automated Billing",
//     description:
//       "Built a customer self-service portal and recurring inspection system integrated with HubSpot, Stripe, QuickBooks, payroll APIs, and NYC property data.",
//     icon: "💳",
//     bannerClass: "from-purple-500/25 via-pink-500/15 to-amber-500/25",
//     labelColor: "text-purple-600 dark:text-purple-400",
//     hoverBorder: "hover:border-purple-500/50",
//     demoUrl: "#contact",
//     githubUrl: "#contact",
//     tags: [
//       { name: "React & Node.js", className: "bg-blue-500/15 text-blue-700 dark:text-blue-300" },
//       { name: "PostgreSQL", className: "bg-purple-500/15 text-purple-700 dark:text-purple-300" },
//       { name: "Stripe & QuickBooks", className: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" },
//     ],
//   },
// ];

// const AT_A_GLANCE = [
//   { label: "Specialization", value: "Full-stack, CRM & integrations" },
//   { label: "Location", value: "Jodhpur, Rajasthan, India" },
//   { label: "Work preference", value: "Fully remote (6 PM – 4 AM IST)" },
//   { label: "Start date", value: "Immediate" },
//   { label: "Languages", value: "English and Hindi" },
// ];

// const cardClass =
//   "rounded-2xl border border-slate-900/10 bg-white/75 text-slate-900 shadow-[0_12px_32px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:shadow-none";

// export default function Home() {
//   const [formState, setFormState] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
//       return;
//     }
//     setSubmitted(true);
//     setFormState({ name: "", email: "", message: "" });
//   };

//   return (
//     <main className="relative min-h-screen overflow-hidden bg-sky-100 text-slate-900 dark:bg-[#03060D] dark:text-white">
//       {/* Full-Page Animated Sky / Jumping Stars Background */}
//       <StarBackground />

//       {/* Navbar */}
//       <Navbar />

//       {/* Hero Section */}
//       <section
//         id="home"
//         className="relative z-10 flex min-h-screen items-center px-6 py-24"
//       >
//         <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-12 lg:flex-row">
//           <div className="relative flex items-center justify-center">
//             <Image
//               src="/profile.jpg"
//               alt="Punit Kanwar Rathore"
//               width={520}
//               height={620}
//               priority
//               className="relative z-10 h-auto w-[330px] rounded-3xl object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.28)] sm:w-[380px] lg:w-[430px]"
//             />
//           </div>

//           <div className="flex w-full justify-center">
//             <HeroTypewriter />
//           </div>
//         </div>
//       </section>

//       {/* About Section */}
//       <section id="about" className="relative z-10 px-6 py-24">
//         <div className="mx-auto max-w-6xl">
//           <div className="mb-14 text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-700 dark:text-blue-400">
//               About Me
//             </p>
//             <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
//               Get to know{" "}
//               <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
//                 me
//               </span>
//             </h2>
//             <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
//           </div>

//           <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_0.95fr]">
//             <div className="space-y-5 rounded-2xl border border-slate-900/10 bg-white/65 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-black/35 sm:p-8">
//               <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
//                 Software built to work{" "}
//                 <span className="text-blue-600 dark:text-blue-400">
//                   in the real world.
//                 </span>
//               </h3>

//               <p className="text-base leading-7 text-slate-800 dark:text-neutral-200">
//                 I&apos;m a Full-Stack Software Engineer passionate about building
//                 reliable, scalable, and user-focused software solutions. My work
//                 spans frontend development, backend engineering, REST API design,
//                 CRM integrations, workflow automation, and system architecture.
//               </p>

//               <p className="text-sm leading-7 text-slate-700 dark:text-neutral-300 sm:text-base">
//                 I enjoy solving complex technical problems, modernizing existing
//                 systems, improving reliability, eliminating redundant processes,
//                 and connecting platforms through well-designed integrations.
//               </p>

//               <p className="text-sm leading-7 text-slate-700 dark:text-neutral-300 sm:text-base">
//                 My experience includes React, TypeScript, Node.js, PostgreSQL,
//                 HubSpot CRM, n8n, Zuper FSM, webhooks, OAuth, billing
//                 integrations, and automation pipelines.
//               </p>

//               <p className="text-sm leading-7 text-slate-700 dark:text-neutral-300 sm:text-base">
//                 I believe good software is about understanding the problem,
//                 designing maintainable solutions, considering downstream impacts,
//                 and building systems that remain reliable as they grow.
//               </p>
//             </div>

//             <div className={`${cardClass} p-6 sm:p-7`}>
//               <h3 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
//                 At a glance
//               </h3>
//               <p className="mt-1 text-xs text-slate-600 dark:text-neutral-400 sm:text-sm">
//                 The systems and teams I work best with
//               </p>

//               <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
//                 {AT_A_GLANCE.map((item) => (
//                   <div
//                     key={item.label}
//                     className="rounded-xl border border-slate-900/10 bg-white/70 p-4 transition duration-300 hover:border-blue-500/40 dark:border-white/[0.08] dark:bg-white/[0.03]"
//                   >
//                     <p className="text-[11px] font-medium text-slate-600 dark:text-neutral-400">
//                       {item.label}
//                     </p>
//                     <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
//                       {item.value}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Skills Section */}
//       <section id="skills" className="relative z-10 px-6 py-24">
//         <div className="mx-auto max-w-6xl">
//           <div className="mb-14 text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-700 dark:text-blue-400">
//               My Skills
//             </p>
//             <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
//               Technologies I{" "}
//               <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
//                 work with
//               </span>
//             </h2>
//             <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
//           </div>

//           <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
//             {SKILLS.map((skill) => (
//               <div
//                 key={skill.name}
//                 className={`${cardClass} group p-6 text-center transition duration-300 hover:-translate-y-2 ${skill.hoverClass}`}
//               >
//                 <div className="text-4xl">{skill.icon}</div>
//                 <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
//                   {skill.name}
//                 </h3>
//                 <p className="mt-1 text-xs text-slate-600 dark:text-neutral-400">
//                   {skill.category}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Certifications & Education Section */}
//       <section id="certifications" className="relative z-10 px-6 py-24">
//         <div className="mx-auto max-w-6xl">
//           <div className="mb-14 text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.35em] text-purple-700 dark:text-purple-400">
//               Credentials
//             </p>
//             <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
//               Education &{" "}
//               <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent dark:from-purple-400 dark:to-blue-400">
//                 Highlights
//               </span>
//             </h2>
//             <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
//           </div>

//           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//             {CERTIFICATIONS.map((cert) => (
//               <div
//                 key={cert.title}
//                 className={`${cardClass} group relative overflow-hidden p-7 transition duration-500 hover:-translate-y-2 ${cert.hoverBorder}`}
//               >
//                 <div
//                   className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${cert.iconBg} text-2xl`}
//                 >
//                   {cert.icon}
//                 </div>
//                 <h3 className="text-lg font-bold text-slate-900 dark:text-white">
//                   {cert.title}
//                 </h3>
//                 <p className={`mt-2 text-sm font-medium ${cert.providerColor}`}>
//                   {cert.provider}
//                 </p>
//                 <p className="mt-4 text-sm leading-6 text-slate-700 dark:text-neutral-400">
//                   {cert.description}
//                 </p>
//                 <p className="mt-5 text-xs text-slate-500 dark:text-neutral-500">
//                   {cert.year}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Projects Section */}
//       <section id="projects" className="relative z-10 px-6 py-24">
//         <div className="mx-auto max-w-6xl">
//           <div className="mb-14 text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-700 dark:text-blue-400">
//               My Projects
//             </p>
//             <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
//               Things I&apos;ve{" "}
//               <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
//                 built
//               </span>
//             </h2>
//             <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
//           </div>

//           <div className="grid gap-7 md:grid-cols-2">
//             {PROJECTS.map((project) => (
//               <div
//                 key={project.title}
//                 className={`${cardClass} group overflow-hidden transition duration-500 hover:-translate-y-2 ${project.hoverBorder}`}
//               >
//                 <div
//                   className={`flex h-52 items-center justify-center bg-gradient-to-br ${project.bannerClass}`}
//                 >
//                   <span className="text-6xl">{project.icon}</span>
//                 </div>

//                 <div className="p-7">
//                   <p
//                     className={`text-xs font-semibold uppercase tracking-wider ${project.labelColor}`}
//                   >
//                     {project.label}
//                   </p>
//                   <h3 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
//                     {project.title}
//                   </h3>
//                   <p className="mt-4 text-sm leading-7 text-slate-700 dark:text-neutral-400">
//                     {project.description}
//                   </p>

//                   <div className="mt-5 flex flex-wrap gap-2">
//                     {project.tags.map((tag) => (
//                       <span
//                         key={tag.name}
//                         className={`rounded-full px-3 py-1 text-xs font-medium ${tag.className}`}
//                       >
//                         {tag.name}
//                       </span>
//                     ))}
//                   </div>

//                   <div className="mt-7 flex gap-3">
//                     <a
//                       href={project.demoUrl}
//                       className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
//                     >
//                       Case Details
//                     </a>
//                     <a
//                       href={project.githubUrl}
//                       className="rounded-lg border border-slate-900/15 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-900/5 dark:border-white/10 dark:text-white dark:hover:bg-white/10"
//                     >
//                       Inquire
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="relative z-10 px-6 py-24">
//         <div className="mx-auto max-w-6xl">
//           <div className="mb-14 text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-700 dark:text-blue-400">
//               Get In Touch
//             </p>
//             <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
//               Let&apos;s{" "}
//               <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
//                 connect
//               </span>
//             </h2>
//             <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
//             <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-slate-700 dark:text-neutral-400">
//               Looking for a Full-Stack Software Engineer for CRM integrations,
//               workflow automation, or scalable web apps? Reach out directly.
//             </p>
//           </div>

//           <div className="mx-auto grid max-w-5xl gap-7 lg:grid-cols-2">
//             <div className={`${cardClass} p-7`}>
//               <h3 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
//                 Let&apos;s work together
//               </h3>
//               <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-neutral-400">
//                 Available for full-time remote roles (6:00 PM – 4:00 AM IST),
//                 system audits, API integrations, and full-stack builds.
//               </p>

//               <div className="mt-7 space-y-4">
//                 <a
//                   href="mailto:punitkanwar8503@gmail.com"
//                   className="group flex items-center gap-4 rounded-xl border border-slate-900/10 bg-white/70 p-4 transition duration-300 hover:translate-x-2 hover:border-blue-500/40 dark:border-white/5 dark:bg-white/[0.03]"
//                 >
//                   <span className="text-lg transition duration-300 group-hover:scale-125">
//                     📧
//                   </span>
//                   <div>
//                     <p className="text-xs text-slate-500">Email</p>
//                     <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
//                       punitkanwar8503@gmail.com
//                     </p>
//                   </div>
//                 </a>

//                 <div className="group flex items-center gap-4 rounded-xl border border-slate-900/10 bg-white/70 p-4 transition duration-300 hover:translate-x-2 hover:border-purple-500/40 dark:border-white/5 dark:bg-white/[0.03]">
//                   <span className="text-lg transition duration-300 group-hover:scale-125">
//                     📍
//                   </span>
//                   <div>
//                     <p className="text-xs text-slate-500">Location & Phone</p>
//                     <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
//                       Jodhpur, Rajasthan, India · +91 8094365101
//                     </p>
//                   </div>
//                 </div>

//                 <div className="group flex items-center gap-4 rounded-xl border border-slate-900/10 bg-white/70 p-4 transition duration-300 hover:translate-x-2 hover:border-emerald-500/40 dark:border-white/5 dark:bg-white/[0.03]">
//                   <span className="animate-pulse text-lg">🟢</span>
//                   <div>
//                     <p className="text-xs text-slate-500">Availability</p>
//                     <p className="mt-1 text-sm font-medium text-emerald-700 dark:text-green-400">
//                       Immediate · Remote (6:00 PM – 4:00 AM IST)
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className={`${cardClass} p-7`}>
//               <h3 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
//                 Send me a message
//               </h3>

//               <form onSubmit={handleSubmit} className="mt-6 space-y-4">
//                 <div>
//                   <label
//                     htmlFor="name"
//                     className="mb-2 block text-xs font-medium text-slate-700 dark:text-neutral-300"
//                   >
//                     Name
//                   </label>
//                   <input
//                     id="name"
//                     type="text"
//                     required
//                     value={formState.name}
//                     onChange={(e) =>
//                       setFormState((prev) => ({ ...prev, name: e.target.value }))
//                     }
//                     placeholder="Your name"
//                     className="w-full rounded-xl border border-slate-900/15 bg-white/85 px-4 py-2.5 text-sm text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-blue-500 dark:border-white/10 dark:bg-black/30 dark:text-white dark:placeholder:text-neutral-600"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="email"
//                     className="mb-2 block text-xs font-medium text-slate-700 dark:text-neutral-300"
//                   >
//                     Email
//                   </label>
//                   <input
//                     id="email"
//                     type="email"
//                     required
//                     value={formState.email}
//                     onChange={(e) =>
//                       setFormState((prev) => ({ ...prev, email: e.target.value }))
//                     }
//                     placeholder="your@email.com"
//                     className="w-full rounded-xl border border-slate-900/15 bg-white/85 px-4 py-2.5 text-sm text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-blue-500 dark:border-white/10 dark:bg-black/30 dark:text-white dark:placeholder:text-neutral-600"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="message"
//                     className="mb-2 block text-xs font-medium text-slate-700 dark:text-neutral-300"
//                   >
//                     Message
//                   </label>
//                   <textarea
//                     id="message"
//                     rows={4}
//                     required
//                     value={formState.message}
//                     onChange={(e) =>
//                       setFormState((prev) => ({
//                         ...prev,
//                         message: e.target.value,
//                       }))
//                     }
//                     placeholder="Tell me about your project..."
//                     className="w-full resize-none rounded-xl border border-slate-900/15 bg-white/85 px-4 py-2.5 text-sm text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-purple-500 dark:border-white/10 dark:bg-black/30 dark:text-white dark:placeholder:text-neutral-600"
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/25 active:scale-[0.98]"
//                 >
//                   Send Message
//                 </button>

//                 {submitted && (
//                   <p className="text-xs font-medium text-emerald-700 dark:text-green-400">
//                     Message ready! Connect a backend API or email service to send it live.
//                   </p>
//                 )}
//               </form>
//             </div>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

// // export default StarBackground;






"use client";

import React, { useEffect, useState } from "react";

type Star = {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
};

type CloudProps = {
  position: string;
  width: number;
  duration: number;
  delay: number;
  direction?: "left" | "right";
  opacity?: number;
};

function MovingCloud({
  position,
  width,
  duration,
  delay,
  direction = "right",
  opacity = 1,
}: CloudProps) {
  const animationName =
    direction === "left" ? "cloudTravelLeft" : "cloudTravelRight";

  return (
    <div
      className={`absolute ${position}`}
      style={{
        width: `${width}px`,
        opacity,
        animationName,
        animationDuration: `${duration}s`,
        animationTimingFunction: "linear",
        animationIterationCount: "infinite",
        animationDelay: `${delay}s`,
        animationFillMode: "both",
        willChange: "transform",
      }}
    >
      <img
        src="/cute-cloud.png"
        alt=""
        draggable={false}
        className="block h-auto w-full select-none drop-shadow-[0_12px_28px_rgba(14,116,144,0.22)]"
      />
    </div>
  );
}

export function StarBackground() {
  const [stars, setStars] = useState<Star[]>([]);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const generatedStars: Star[] = Array.from({ length: 130 }, (_, index) => ({
      id: index,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 2.2 + 1.1,
      duration: Math.random() * 1.4 + 1.1,
      delay: Math.random() * 2,
      opacity: Math.random() * 0.65 + 0.3,
    }));

    setStars(generatedStars);

    const updateTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };

    updateTheme();

    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <style>{`
        @keyframes starJump {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          45% {
            transform: translate3d(0, -8px, 0) scale(1.18);
          }
          72% {
            transform: translate3d(0, -2px, 0) scale(1.05);
          }
        }
      `}</style>

      {isDark && (
        <div className="absolute inset-0 overflow-hidden bg-[#03060D]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#101B32_0%,#070D1B_42%,#03060D_75%,#010205_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(59,130,246,0.10),transparent_32%)]" />

          <div className="absolute left-[7%] top-[7%] z-[3] sm:left-[10%] sm:top-[8%]">
            <div className="relative h-[88px] w-[88px] animate-[moonFloat_8s_ease-in-out_infinite] sm:h-[98px] sm:w-[98px]">
              <svg
                viewBox="0 0 100 100"
                className="h-full w-full overflow-visible drop-shadow-[0_0_10px_rgba(255,255,255,0.95)] drop-shadow-[0_0_28px_rgba(226,232,240,0.65)]"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="crescentMoonGradient" cx="30%" cy="25%" r="80%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="38%" stopColor="#f8fafc" />
                    <stop offset="70%" stopColor="#e2e8f0" />
                    <stop offset="100%" stopColor="#aebdce" />
                  </radialGradient>
                  <mask id="crescentMoonMask">
                    <rect x="0" y="0" width="100" height="100" fill="black" />
                    <circle cx="44" cy="50" r="41" fill="white" />
                    <circle cx="63" cy="42" r="39" fill="black" />
                  </mask>
                </defs>
                <g mask="url(#crescentMoonMask)">
                  <circle cx="44" cy="50" r="41" fill="url(#crescentMoonGradient)" />
                </g>
              </svg>
            </div>
          </div>

          <div className="absolute inset-0">
            {stars.map((star) => (
              <span
                key={star.id}
                className="absolute rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.75)] will-change-transform"
                style={{
                  left: `${star.left}%`,
                  top: `${star.top}%`,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  opacity: star.opacity,
                  animationName: "starJump",
                  animationDuration: `${star.duration}s`,
                  animationTimingFunction: "ease-in-out",
                  animationIterationCount: "infinite",
                  animationDelay: `${star.delay}s`,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {!isDark && (
        <div className="absolute inset-0 overflow-hidden bg-sky-100">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#e0f2fe_0%,#bae6fd_35%,#fde68a_78%,#fed7aa_100%)]" />
          <div className="absolute left-[7%] top-[7%] z-[2] sm:left-[10%] sm:top-[8%]">
            <div className="relative h-[64px] w-[64px] rounded-full bg-[radial-gradient(circle_at_30%_25%,#ffffff,#fef08a_40%,#fbbf24_75%,#f59e0b)] shadow-[0_0_38px_rgba(251,191,36,0.85),0_0_95px_rgba(245,158,11,0.4)] sm:h-[76px] sm:w-[76px]" />
          </div>
          <MovingCloud position="left-[-220px] top-[5%]" width={155} duration={26} delay={-4} direction="right" opacity={0.85} />
          <MovingCloud position="right-[-220px] top-[11%]" width={170} duration={30} delay={-12} direction="left" opacity={0.78} />
          <MovingCloud position="left-[-220px] top-[78%]" width={165} duration={46} delay={-18} direction="right" opacity={0.72} />
          <MovingCloud position="right-[-220px] top-[84%]" width={180} duration={54} delay={-28} direction="left" opacity={0.65} />
        </div>
      )}
    </div>
  );
}

export default StarBackground;