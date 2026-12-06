// import Image from "next/image";
// import Navbar from "../components/ui/Navbar";
// import { StarBackground } from "../components/ui/star-background";

// import { HeroTypewriter } from "../components/ui/hero-typewriter";

// export default function Home() {
//   return (
//     <main className="min-h-screen overflow-hidden bg-black text-white">
//       {/* Navbar */}
//       <Navbar />

//       {/* Hero Section */}
// <section
//   id="home"
//   className="relative flex min-h-screen items-center overflow-hidden px-6 py-24"
// >
//   {/* Animated Stars Background */}
//   <StarBackground />

//   {/* Hero Content */}
//   <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-12 lg:flex-row">

//  {/* ========================================= */}
// {/* PROFILE IMAGE */}
// {/* ========================================= */}

// <div className="relative flex items-center justify-center">

//   <Image
//     src="/profile.jpg"
//     alt="Punit Kanwar Rathore"
//     width={520}
//     height={620}
//     priority
//     className="
//       relative
//       z-10
//       h-auto
//       w-[330px]
//       object-contain
//       drop-shadow-[0_20px_35px_rgba(0,0,0,0.25)]
//       sm:w-[380px]
//       lg:w-[430px]
//     "
//   />

// </div>


//     {/* Text Content */}
//     <div className="flex w-full justify-center">
//   <HeroTypewriter />
// </div>

//   </div>
// </section>

// {/* About Section */}

//       {/* About Section */}


// {/* About Section */}
// <section
//   id="about"
//   className="relative min-h-screen overflow-hidden px-6 py-24"
// >
//   {/* Background Glow */}
//   <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
//   <div className="pointer-events-none absolute right-[-10%] bottom-[10%] h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />

//   <div className="relative z-10 mx-auto max-w-6xl">

//     {/* Heading */}
//     <div className="mb-14 text-center">
//       <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-400">
//         About Me
//       </p>

//       <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
//         Get to know{" "}
//         <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//           me
//         </span>
//       </h2>

//       <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
//     </div>

//     {/* Content */}
//     <div className="grid items-center gap-12 lg:grid-cols-2">

//       {/* About Text */}
//       <div>
//         <h3 className="text-2xl font-bold text-white sm:text-3xl">
//           I'm{" "}
//           <span className="text-blue-400">
//             Punit Kanwar Rathore

    
//           </span>
//         </h3>

//         <p className="mt-5 text-base leading-7 text-neutral-300 sm:text-lg">
//           I'm a passionate{" "}
//           <span className="font-semibold text-purple-400">
//             Data Analyst
//           </span>{" "}
//           who enjoys building modern, scalable, and user-friendly
//           digital experiences.
//         </p>

//         <p className="mt-4 text-sm leading-7 text-neutral-400 sm:text-base">
//           I love turning ideas into real-world applications, solving
//           problems through clean code, and continuously learning new
//           technologies.
//         </p>

//         <p className="mt-4 text-sm leading-7 text-neutral-400 sm:text-base">
//           My goal is to grow as a software engineer while creating
//           meaningful products and contributing to real-world projects.
//         </p>
//       </div>

//       {/* What I Do */}
//       <div className="group relative">

//         {/* Glow */}
//         <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 opacity-10 blur-lg transition duration-500 group-hover:opacity-30" />

//         <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 group-hover:-translate-y-1">

//           <h3 className="text-2xl font-bold text-white">
//             What I do
//           </h3>

//           <p className="mt-2 text-sm text-neutral-500">
//             Things I enjoy building
//           </p>

//           <div className="mt-6 space-y-3">

//             <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-1 hover:bg-blue-500/10">
//               <span className="text-xl">💻</span>
//               <div>
//                 <h4 className="text-sm font-semibold text-white">
//                   Full-Stack Development
//                 </h4>
//                 <p className="mt-1 text-xs text-neutral-500">
//                   Complete web applications
//                 </p>
//               </div>
//             </div>

//             <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-1 hover:bg-purple-500/10">
//               <span className="text-xl">🎨</span>
//               <div>
//                 <h4 className="text-sm font-semibold text-white">
//                   Frontend Development
//                 </h4>
//                 <p className="mt-1 text-xs text-neutral-500">
//                   Modern user interfaces
//                 </p>
//               </div>
//             </div>

//             <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-1 hover:bg-pink-500/10">
//               <span className="text-xl">⚙️</span>
//               <div>
//                 <h4 className="text-sm font-semibold text-white">
//                   Backend Development
//                 </h4>
//                 <p className="mt-1 text-xs text-neutral-500">
//                   APIs and server-side systems
//                 </p>
//               </div>
//             </div>

//             <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-1 hover:bg-green-500/10">
//               <span className="text-xl">🧠</span>
//               <div>
//                 <h4 className="text-sm font-semibold text-white">
//                   Problem Solving
//                 </h4>
//                 <p className="mt-1 text-xs text-neutral-500">
//                   Practical solutions
//                 </p>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>

//     </div>
//   </div>
// </section>
// {/* Skills Section */}
// <section
//   id="skills"
//   className="relative min-h-screen overflow-hidden px-6 py-24"
// >
//   {/* Background Glow */}
//   <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
//   <div className="pointer-events-none absolute right-[-10%] bottom-[10%] h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />

//   <div className="relative z-10 mx-auto max-w-6xl">

//     {/* Heading */}
//     <div className="mb-14 text-center">
//       <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-400">
//         My Skills
//       </p>

//       <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
//         Technologies I{" "}
//         <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//           work with
//         </span>
//       </h2>

//       <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
//     </div>

//     {/* Skills Grid */}
//     <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">

//       {/* React */}
//       <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-blue-500/10">
//         <div className="text-4xl">⚛️</div>
//         <h3 className="mt-4 text-base font-semibold text-white">
//           React
//         </h3>
//         <p className="mt-1 text-xs text-neutral-500">
//           Frontend
//         </p>
//       </div>

//       {/* Next.js */}
//       <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-purple-500/40 hover:bg-purple-500/10">
//         <div className="text-4xl">▲</div>
//         <h3 className="mt-4 text-base font-semibold text-white">
//           Next.js
//         </h3>
//         <p className="mt-1 text-xs text-neutral-500">
//           Framework
//         </p>
//       </div>

//       {/* JavaScript */}
//       <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-yellow-500/40 hover:bg-yellow-500/10">
//         <div className="text-4xl">JS</div>
//         <h3 className="mt-4 text-base font-semibold text-white">
//           JavaScript
//         </h3>
//         <p className="mt-1 text-xs text-neutral-500">
//           Language
//         </p>
//       </div>

//       {/* TypeScript */}
//       <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-blue-500/40 hover:bg-blue-500/10">
//         <div className="text-4xl">TS</div>
//         <h3 className="mt-4 text-base font-semibold text-white">
//           TypeScript
//         </h3>
//         <p className="mt-1 text-xs text-neutral-500">
//           Language
//         </p>
//       </div>

//       {/* Node.js */}
//       <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-green-500/40 hover:bg-green-500/10">
//         <div className="text-4xl">🟢</div>
//         <h3 className="mt-4 text-base font-semibold text-white">
//           Node.js
//         </h3>
//         <p className="mt-1 text-xs text-neutral-500">
//           Backend
//         </p>
//       </div>

//       {/* Express */}
//       <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-gray-500/40 hover:bg-gray-500/10">
//         <div className="text-4xl">⚡</div>
//         <h3 className="mt-4 text-base font-semibold text-white">
//           Express.js
//         </h3>
//         <p className="mt-1 text-xs text-neutral-500">
//           Backend
//         </p>
//       </div>

//       {/* MongoDB */}
//       <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-green-500/40 hover:bg-green-500/10">
//         <div className="text-4xl">🍃</div>
//         <h3 className="mt-4 text-base font-semibold text-white">
//           MongoDB
//         </h3>
//         <p className="mt-1 text-xs text-neutral-500">
//           Database
//         </p>
//       </div>

//       {/* Git */}
//       <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-orange-500/40 hover:bg-orange-500/10">
//         <div className="text-4xl">🔀</div>
//         <h3 className="mt-4 text-base font-semibold text-white">
//           Git & GitHub
//         </h3>
//         <p className="mt-1 text-xs text-neutral-500">
//           Version Control
//         </p>
//       </div>

//     </div>
//   </div>
// </section>
// {/* Certifications Section */}
// <section
//   id="certifications"
//   className="relative min-h-screen overflow-hidden px-6 py-24"
// >
//   {/* Background Glow */}
//   <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />
//   <div className="pointer-events-none absolute right-[-10%] bottom-[10%] h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />

//   <div className="relative z-10 mx-auto max-w-6xl">

//     {/* Heading */}
//     <div className="mb-14 text-center">
//       <p className="text-xs font-semibold uppercase tracking-[0.35em] text-purple-400">
//         Certifications
//       </p>

//       <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
//         My{" "}
//         <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
//           Certifications
//         </span>
//       </h2>

//       <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
//     </div>

//     {/* Certification Cards */}
//     <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

//       {/* Certification 1 */}
//       <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-purple-500/40">
        
//         <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-2xl">
//           🏆
//         </div>

//         <h3 className="text-lg font-bold text-white">
//           Full-Stack Development
//         </h3>

//         <p className="mt-2 text-sm font-medium text-purple-400">
//           Certification Provider
//         </p>

//         <p className="mt-4 text-sm leading-6 text-neutral-400">
//           Certification demonstrating knowledge of modern
//           frontend and backend web development.
//         </p>

//         <p className="mt-5 text-xs text-neutral-500">
//           2026
//         </p>
//       </div>

//       {/* Certification 2 */}
//       <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-blue-500/40">

//         <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl">
//           🎓
//         </div>

//         <h3 className="text-lg font-bold text-white">
//           Web Development
//         </h3>

//         <p className="mt-2 text-sm font-medium text-blue-400">
//           Certification Provider
//         </p>

//         <p className="mt-4 text-sm leading-6 text-neutral-400">
//           Certification focused on building responsive and
//           modern web applications.
//         </p>

//         <p className="mt-5 text-xs text-neutral-500">
//           2026
//         </p>
//       </div>

//       {/* Certification 3 */}
//       <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-pink-500/40">

//         <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500/10 text-2xl">
//           📜
//         </div>

//         <h3 className="text-lg font-bold text-white">
//           Programming & Development
//         </h3>

//         <p className="mt-2 text-sm font-medium text-pink-400">
//           Certification Provider
//         </p>

//         <p className="mt-4 text-sm leading-6 text-neutral-400">
//           Certification demonstrating programming and software
//           development fundamentals.
//         </p>

//         <p className="mt-5 text-xs text-neutral-500">
//           2026
//         </p>
//       </div>

//     </div>
//   </div>
// </section>
// {/* Projects Section */}
// <section
//   id="projects"
//   className="relative min-h-screen overflow-hidden px-6 py-24"
// >
//   {/* Background Glow */}
//   <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
//   <div className="pointer-events-none absolute right-[-10%] bottom-[10%] h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />

//   <div className="relative z-10 mx-auto max-w-6xl">

//     {/* Heading */}
//     <div className="mb-14 text-center">
//       <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-400">
//         My Projects
//       </p>

//       <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
//         Things I've{" "}
//         <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//           built
//         </span>
//       </h2>

//       <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
//     </div>

//     {/* Projects Grid */}
//     <div className="grid gap-7 md:grid-cols-2">

//       {/* Project 1 */}
//       <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-blue-500/40">

//         {/* Project Image */}
//         <div className="flex h-52 items-center justify-center bg-gradient-to-br from-blue-500/20 to-purple-500/20">
//           <span className="text-6xl">💻</span>
//         </div>

//         {/* Project Content */}
//         <div className="p-7">

//           <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
//             Featured Project
//           </p>

//           <h3 className="mt-3 text-2xl font-bold text-white">
//             Project One
//           </h3>

//           <p className="mt-4 text-sm leading-7 text-neutral-400">
//             A modern full-stack web application built to solve
//             real-world problems with a clean and responsive user
//             experience.
//           </p>

//           {/* Technologies */}
//           <div className="mt-5 flex flex-wrap gap-2">
//             <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
//               Next.js
//             </span>

//             <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
//               React
//             </span>

//             <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-300">
//               Node.js
//             </span>
//           </div>

//           {/* Links */}
//           <div className="mt-7 flex gap-3">
//             <a
//               href="#"
//               className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-neutral-200"
//             >
//               Live Demo
//             </a>

//             <a
//               href="#"
//               className="rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
//             >
//               GitHub
//             </a>
//           </div>

//         </div>
//       </div>

//       {/* Project 2 */}
//       <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-purple-500/40">

//         {/* Project Image */}
//         <div className="flex h-52 items-center justify-center bg-gradient-to-br from-purple-500/20 to-pink-500/20">
//           <span className="text-6xl">🚀</span>
//         </div>

//         {/* Project Content */}
//         <div className="p-7">

//           <p className="text-xs font-semibold uppercase tracking-wider text-purple-400">
//             Featured Project
//           </p>

//           <h3 className="mt-3 text-2xl font-bold text-white">
//             Project Two
//           </h3>

//           <p className="mt-4 text-sm leading-7 text-neutral-400">
//             A responsive application focused on delivering a smooth
//             user experience with modern frontend and backend
//             technologies.
//           </p>

//           {/* Technologies */}
//           <div className="mt-5 flex flex-wrap gap-2">
//             <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
//               TypeScript
//             </span>

//             <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
//               Express
//             </span>

//             <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-300">
//               MongoDB
//             </span>
//           </div>

//           {/* Links */}
//           <div className="mt-7 flex gap-3">
//             <a
//               href="#"
//               className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-neutral-200"
//             >
//               Live Demo
//             </a>

//             <a
//               href="#"
//               className="rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
//             >
//               GitHub
//             </a>
//           </div>

//         </div>
//       </div>

//     </div>
//   </div>
// </section>
// {/* Contact Section */}
// {/* Contact Section */}
// <section
//   id="contact"
//   className="relative min-h-screen overflow-hidden px-6 py-24"
// >
//   {/* Background Glow */}
//   <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 animate-pulse rounded-full bg-blue-600/10 blur-[100px]" />
//   <div className="pointer-events-none absolute bottom-[10%] right-[-10%] h-72 w-72 animate-pulse rounded-full bg-purple-600/10 blur-[100px]" />

//   <div className="relative z-10 mx-auto max-w-6xl">

//     {/* Heading */}
//     <div className="mb-14 text-center animate-[fadeInUp_0.8s_ease-out]">
//       <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
//         Get In Touch
//       </p>

//       <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
//         Let's{" "}
//         <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//           connect
//         </span>
//       </h2>

//       <div className="mx-auto mt-4 h-1 w-14 animate-pulse rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

//       <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-neutral-400">
//         Have a project, opportunity, or just want to say hello?
//         Feel free to reach out. I'd love to hear from you.
//       </p>
//     </div>

//     {/* Contact Content */}
//     <div className="mx-auto grid max-w-5xl gap-7 lg:grid-cols-2">

//       {/* Contact Information */}
//       <div className="animate-[fadeInLeft_0.9s_ease-out] rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-blue-500/30 hover:bg-white/[0.06]">

//         <h3 className="text-xl font-bold text-white sm:text-2xl">
//           Let's work together
//         </h3>

//         <p className="mt-3 text-sm leading-6 text-neutral-400">
//           I'm always open to discussing new projects, development
//           opportunities, collaborations, or interesting ideas.
//         </p>

//         <div className="mt-7 space-y-4">

//           {/* Email */}
//           <a
//             href="mailto:your-email@example.com"
//             className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-2 hover:bg-blue-500/10"
//           >
//             <span className="text-lg transition duration-300 group-hover:scale-125">
//               📧
//             </span>

//             <div>
//               <p className="text-xs text-neutral-500">
//                 Email
//               </p>

//               <p className="mt-1 text-sm font-medium text-white">
//                 your-email@example.com
//               </p>
//             </div>
//           </a>

//           {/* Location */}
//           <div className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-2 hover:bg-purple-500/10">
//             <span className="text-lg transition duration-300 group-hover:scale-125">
//               📍
//             </span>

//             <div>
//               <p className="text-xs text-neutral-500">
//                 Location
//               </p>

//               <p className="mt-1 text-sm font-medium text-white">
//                 India
//               </p>
//             </div>
//           </div>

//           {/* Availability */}
//           <div className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-2 hover:bg-green-500/10">
//             <span className="text-lg animate-pulse">
//               🟢
//             </span>

//             <div>
//               <p className="text-xs text-neutral-500">
//                 Availability
//               </p>

//               <p className="mt-1 text-sm font-medium text-green-400">
//                 Open to opportunities
//               </p>
//             </div>
//           </div>

//         </div>
//       </div>

//       {/* Contact Form */}
//       <div className="animate-[fadeInRight_0.9s_ease-out] rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-purple-500/30 hover:bg-white/[0.06]">

//         <h3 className="text-xl font-bold text-white sm:text-2xl">
//           Send me a message
//         </h3>

//         <form className="mt-6 space-y-4">

//           {/* Name */}
//           <div>
//             <label
//               htmlFor="name"
//               className="mb-2 block text-xs font-medium text-neutral-300"
//             >
//               Name
//             </label>

//             <input
//               id="name"
//               type="text"
//               placeholder="Your name"
//               className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none placeholder:text-neutral-600 transition duration-300 focus:border-blue-500 focus:bg-blue-500/5"
//             />
//           </div>

//           {/* Email */}
//           <div>
//             <label
//               htmlFor="email"
//               className="mb-2 block text-xs font-medium text-neutral-300"
//             >
//               Email
//             </label>

//             <input
//               id="email"
//               type="email"
//               placeholder="your@email.com"
//               className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none placeholder:text-neutral-600 transition duration-300 focus:border-blue-500 focus:bg-blue-500/5"
//             />
//           </div>

//           {/* Message */}
//           <div>
//             <label
//               htmlFor="message"
//               className="mb-2 block text-xs font-medium text-neutral-300"
//             >
//               Message
//             </label>

//             <textarea
//               id="message"
//               rows={4}
//               placeholder="Tell me about your project..."
//               className="w-full resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none placeholder:text-neutral-600 transition duration-300 focus:border-purple-500 focus:bg-purple-500/5"
//             />
//           </div>

//           {/* Button */}
//           <button
//             type="submit"
//             className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-2.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/20 active:scale-[0.98]"
//           >
//             Send Message
//           </button>

//         </form>
//       </div>

//     </div>
//   </div>
// </section>
//     </main>
//   );
// }


// "use client";

// import React, { useState } from "react";
// import Image from "next/image";
// import Navbar from "../components/ui/Navbar";
// import { StarBackground } from "../components/ui/star-background";
// import { HeroTypewriter } from "../components/ui/hero-typewriter";

// const SKILLS = [
//   {
//     name: "React",
//     category: "Frontend",
//     icon: "⚛️",
//     hoverClass: "hover:border-blue-500/40 hover:bg-blue-500/10",
//   },
//   {
//     name: "Next.js",
//     category: "Framework",
//     icon: "▲",
//     hoverClass: "hover:border-purple-500/40 hover:bg-purple-500/10",
//   },
//   {
//     name: "JavaScript",
//     category: "Language",
//     icon: "JS",
//     hoverClass: "hover:border-yellow-500/40 hover:bg-yellow-500/10",
//   },
//   {
//     name: "TypeScript",
//     category: "Language",
//     icon: "TS",
//     hoverClass: "hover:border-blue-500/40 hover:bg-blue-500/10",
//   },
//   {
//     name: "Node.js",
//     category: "Backend",
//     icon: "🟢",
//     hoverClass: "hover:border-green-500/40 hover:bg-green-500/10",
//   },
//   {
//     name: "Express.js",
//     category: "Backend",
//     icon: "⚡",
//     hoverClass: "hover:border-gray-500/40 hover:bg-gray-500/10",
//   },
//   {
//     name: "MongoDB",
//     category: "Database",
//     icon: "🍃",
//     hoverClass: "hover:border-green-500/40 hover:bg-green-500/10",
//   },
//   {
//     name: "Git & GitHub",
//     category: "Version Control",
//     icon: "🔀",
//     hoverClass: "hover:border-orange-500/40 hover:bg-orange-500/10",
//   },
// ];

// const CERTIFICATIONS = [
//   {
//     title: "Full-Stack Development",
//     provider: "Certification Provider",
//     description:
//       "Certification demonstrating knowledge of modern frontend and backend web development.",
//     year: "2026",
//     icon: "🏆",
//     iconBg: "bg-purple-500/10",
//     providerColor: "text-purple-400",
//     hoverBorder: "hover:border-purple-500/40",
//   },
//   {
//     title: "Web Development",
//     provider: "Certification Provider",
//     description:
//       "Certification focused on building responsive and modern web applications.",
//     year: "2026",
//     icon: "🎓",
//     iconBg: "bg-blue-500/10",
//     providerColor: "text-blue-400",
//     hoverBorder: "hover:border-blue-500/40",
//   },
//   {
//     title: "Programming & Development",
//     provider: "Certification Provider",
//     description:
//       "Certification demonstrating programming and software development fundamentals.",
//     year: "2026",
//     icon: "📜",
//     iconBg: "bg-pink-500/10",
//     providerColor: "text-pink-400",
//     hoverBorder: "hover:border-pink-500/40",
//   },
// ];

// const PROJECTS = [
//   {
//     label: "Featured Project",
//     title: "Project One",
//     description:
//       "A modern full-stack web application built to solve real-world problems with a clean and responsive user experience.",
//     icon: "💻",
//     bannerClass: "from-blue-500/20 to-purple-500/20",
//     labelColor: "text-blue-400",
//     hoverBorder: "hover:border-blue-500/40",
//     demoUrl: "#",
//     githubUrl: "#",
//     tags: [
//       { name: "Next.js", className: "bg-blue-500/10 text-blue-300" },
//       { name: "React", className: "bg-purple-500/10 text-purple-300" },
//       { name: "Node.js", className: "bg-green-500/10 text-green-300" },
//     ],
//   },
//   {
//     label: "Featured Project",
//     title: "Project Two",
//     description:
//       "A responsive application focused on delivering a smooth user experience with modern frontend and backend technologies.",
//     icon: "🚀",
//     bannerClass: "from-purple-500/20 to-pink-500/20",
//     labelColor: "text-purple-400",
//     hoverBorder: "hover:border-purple-500/40",
//     demoUrl: "#",
//     githubUrl: "#",
//     tags: [
//       { name: "TypeScript", className: "bg-blue-500/10 text-blue-300" },
//       { name: "Express", className: "bg-purple-500/10 text-purple-300" },
//       { name: "MongoDB", className: "bg-green-500/10 text-green-300" },
//     ],
//   },
// ];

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
//     <main className="min-h-screen overflow-hidden bg-black text-white">
//       {/* Navbar */}
//       <Navbar />

//       {/* Hero Section */}
//       <section
//         id="home"
//         className="relative flex min-h-screen items-center overflow-hidden px-6 py-24"
//       >
//         {/* Animated Sky / Stars Background */}
//         <StarBackground />

//         {/* Hero Content */}
//         <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-12 lg:flex-row">
//           {/* Profile Image */}
//           <div className="relative flex items-center justify-center">
//             <Image
//               src="/profile.jpg"
//               alt="Punit Kanwar Rathore"
//               width={520}
//               height={620}
//               priority
//               className="relative z-10 h-auto w-[330px] object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.25)] sm:w-[380px] lg:w-[430px]"
//             />
//           </div>

//           {/* Text Content */}
//           <div className="flex w-full justify-center">
//             <HeroTypewriter />
//           </div>
//         </div>
//       </section>

//       {/* About Section */}
//       <section
//         id="about"
//         className="relative min-h-screen overflow-hidden px-6 py-24"
//       >
//         <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
//         <div className="pointer-events-none absolute bottom-[10%] right-[-10%] h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />

//         <div className="relative z-10 mx-auto max-w-6xl">
//           <div className="mb-14 text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-400">
//               About Me
//             </p>

//             <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
//               Get to know{" "}
//               <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//                 me
//               </span>
//             </h2>

//             <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
//           </div>

//           <div className="grid items-center gap-12 lg:grid-cols-2">
//             {/* About Text */}
//             <div>
//               <h3 className="text-2xl font-bold text-white sm:text-3xl">
//                 I&apos;m{" "}
//                 <span className="text-blue-400">Punit Kanwar Rathore</span>
//               </h3>

//               <p className="mt-5 text-base leading-7 text-neutral-300 sm:text-lg">
//                 I&apos;m a passionate{" "}
//                 <span className="font-semibold text-purple-400">
//                   Data Analyst
//                 </span>{" "}
//                 who enjoys building modern, scalable, and user-friendly
//                 digital experiences.
//               </p>

//               <p className="mt-4 text-sm leading-7 text-neutral-400 sm:text-base">
//                 I love turning ideas into real-world applications, solving
//                 problems through clean code, and continuously learning new
//                 technologies.
//               </p>

//               <p className="mt-4 text-sm leading-7 text-neutral-400 sm:text-base">
//                 My goal is to grow as a software engineer while creating
//                 meaningful products and contributing to real-world projects.
//               </p>
//             </div>

//             {/* What I Do */}
//             <div className="group relative">
//               <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 opacity-10 blur-lg transition duration-500 group-hover:opacity-30" />

//               <div className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 group-hover:-translate-y-1">
//                 <h3 className="text-2xl font-bold text-white">What I do</h3>
//                 <p className="mt-2 text-sm text-neutral-500">
//                   Things I enjoy building
//                 </p>

//                 <div className="mt-6 space-y-3">
//                   <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-1 hover:bg-blue-500/10">
//                     <span className="text-xl">💻</span>
//                     <div>
//                       <h4 className="text-sm font-semibold text-white">
//                         Full-Stack Development
//                       </h4>
//                       <p className="mt-1 text-xs text-neutral-500">
//                         Complete web applications
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-1 hover:bg-purple-500/10">
//                     <span className="text-xl">🎨</span>
//                     <div>
//                       <h4 className="text-sm font-semibold text-white">
//                         Frontend Development
//                       </h4>
//                       <p className="mt-1 text-xs text-neutral-500">
//                         Modern user interfaces
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-1 hover:bg-pink-500/10">
//                     <span className="text-xl">⚙️</span>
//                     <div>
//                       <h4 className="text-sm font-semibold text-white">
//                         Backend Development
//                       </h4>
//                       <p className="mt-1 text-xs text-neutral-500">
//                         APIs and server-side systems
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-1 hover:bg-green-500/10">
//                     <span className="text-xl">🧠</span>
//                     <div>
//                       <h4 className="text-sm font-semibold text-white">
//                         Problem Solving
//                       </h4>
//                       <p className="mt-1 text-xs text-neutral-500">
//                         Practical solutions
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Skills Section */}
//       <section
//         id="skills"
//         className="relative min-h-screen overflow-hidden px-6 py-24"
//       >
//         <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
//         <div className="pointer-events-none absolute bottom-[10%] right-[-10%] h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />

//         <div className="relative z-10 mx-auto max-w-6xl">
//           <div className="mb-14 text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-400">
//               My Skills
//             </p>

//             <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
//               Technologies I{" "}
//               <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//                 work with
//               </span>
//             </h2>

//             <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
//           </div>

//           <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
//             {SKILLS.map((skill) => (
//               <div
//                 key={skill.name}
//                 className={`group rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition duration-300 hover:-translate-y-2 ${skill.hoverClass}`}
//               >
//                 <div className="text-4xl">{skill.icon}</div>
//                 <h3 className="mt-4 text-base font-semibold text-white">
//                   {skill.name}
//                 </h3>
//                 <p className="mt-1 text-xs text-neutral-500">
//                   {skill.category}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Certifications Section */}
//       <section
//         id="certifications"
//         className="relative min-h-screen overflow-hidden px-6 py-24"
//       >
//         <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />
//         <div className="pointer-events-none absolute bottom-[10%] right-[-10%] h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />

//         <div className="relative z-10 mx-auto max-w-6xl">
//           <div className="mb-14 text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.35em] text-purple-400">
//               Certifications
//             </p>

//             <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
//               My{" "}
//               <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
//                 Certifications
//               </span>
//             </h2>

//             <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
//           </div>

//           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//             {CERTIFICATIONS.map((cert) => (
//               <div
//                 key={cert.title}
//                 className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:-translate-y-2 ${cert.hoverBorder}`}
//               >
//                 <div
//                   className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${cert.iconBg} text-2xl`}
//                 >
//                   {cert.icon}
//                 </div>

//                 <h3 className="text-lg font-bold text-white">{cert.title}</h3>
//                 <p className={`mt-2 text-sm font-medium ${cert.providerColor}`}>
//                   {cert.provider}
//                 </p>
//                 <p className="mt-4 text-sm leading-6 text-neutral-400">
//                   {cert.description}
//                 </p>
//                 <p className="mt-5 text-xs text-neutral-500">{cert.year}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Projects Section */}
//       <section
//         id="projects"
//         className="relative min-h-screen overflow-hidden px-6 py-24"
//       >
//         <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
//         <div className="pointer-events-none absolute bottom-[10%] right-[-10%] h-72 w-72 rounded-full bg-purple-600/10 blur-[100px]" />

//         <div className="relative z-10 mx-auto max-w-6xl">
//           <div className="mb-14 text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-400">
//               My Projects
//             </p>

//             <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
//               Things I&apos;ve{" "}
//               <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//                 built
//               </span>
//             </h2>

//             <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
//           </div>

//           <div className="grid gap-7 md:grid-cols-2">
//             {PROJECTS.map((project) => (
//               <div
//                 key={project.title}
//                 className={`group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl transition duration-500 hover:-translate-y-2 ${project.hoverBorder}`}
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

//                   <h3 className="mt-3 text-2xl font-bold text-white">
//                     {project.title}
//                   </h3>

//                   <p className="mt-4 text-sm leading-7 text-neutral-400">
//                     {project.description}
//                   </p>

//                   <div className="mt-5 flex flex-wrap gap-2">
//                     {project.tags.map((tag) => (
//                       <span
//                         key={tag.name}
//                         className={`rounded-full px-3 py-1 text-xs ${tag.className}`}
//                       >
//                         {tag.name}
//                       </span>
//                     ))}
//                   </div>

//                   <div className="mt-7 flex gap-3">
//                     <a
//                       href={project.demoUrl}
//                       className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-neutral-200"
//                     >
//                       Live Demo
//                     </a>

//                     <a
//                       href={project.githubUrl}
//                       className="rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
//                     >
//                       GitHub
//                     </a>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section
//         id="contact"
//         className="relative min-h-screen overflow-hidden px-6 py-24"
//       >
//         <div className="pointer-events-none absolute left-[-10%] top-[20%] h-72 w-72 animate-pulse rounded-full bg-blue-600/10 blur-[100px]" />
//         <div className="pointer-events-none absolute bottom-[10%] right-[-10%] h-72 w-72 animate-pulse rounded-full bg-purple-600/10 blur-[100px]" />

//         <div className="relative z-10 mx-auto max-w-6xl">
//           <div className="mb-14 animate-[fadeInUp_0.8s_ease-out] text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
//               Get In Touch
//             </p>

//             <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
//               Let&apos;s{" "}
//               <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
//                 connect
//               </span>
//             </h2>

//             <div className="mx-auto mt-4 h-1 w-14 animate-pulse rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

//             <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-neutral-400">
//               Have a project, opportunity, or just want to say hello? Feel free
//               to reach out. I&apos;d love to hear from you.
//             </p>
//           </div>

//           <div className="mx-auto grid max-w-5xl gap-7 lg:grid-cols-2">
//             {/* Contact Information */}
//             <div className="animate-[fadeInLeft_0.9s_ease-out] rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-blue-500/30 hover:bg-white/[0.06]">
//               <h3 className="text-xl font-bold text-white sm:text-2xl">
//                 Let&apos;s work together
//               </h3>

//               <p className="mt-3 text-sm leading-6 text-neutral-400">
//                 I&apos;m always open to discussing new projects, development
//                 opportunities, collaborations, or interesting ideas.
//               </p>

//               <div className="mt-7 space-y-4">
//                 <a
//                   href="mailto:your-email@example.com"
//                   className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-2 hover:bg-blue-500/10"
//                 >
//                   <span className="text-lg transition duration-300 group-hover:scale-125">
//                     📧
//                   </span>
//                   <div>
//                     <p className="text-xs text-neutral-500">Email</p>
//                     <p className="mt-1 text-sm font-medium text-white">
//                       your-email@example.com
//                     </p>
//                   </div>
//                 </a>

//                 <div className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-2 hover:bg-purple-500/10">
//                   <span className="text-lg transition duration-300 group-hover:scale-125">
//                     📍
//                   </span>
//                   <div>
//                     <p className="text-xs text-neutral-500">Location</p>
//                     <p className="mt-1 text-sm font-medium text-white">India</p>
//                   </div>
//                 </div>

//                 <div className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition duration-300 hover:translate-x-2 hover:bg-green-500/10">
//                   <span className="animate-pulse text-lg">🟢</span>
//                   <div>
//                     <p className="text-xs text-neutral-500">Availability</p>
//                     <p className="mt-1 text-sm font-medium text-green-400">
//                       Open to opportunities
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Contact Form */}
//             <div className="animate-[fadeInRight_0.9s_ease-out] rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-purple-500/30 hover:bg-white/[0.06]">
//               <h3 className="text-xl font-bold text-white sm:text-2xl">
//                 Send me a message
//               </h3>

//               <form onSubmit={handleSubmit} className="mt-6 space-y-4">
//                 <div>
//                   <label
//                     htmlFor="name"
//                     className="mb-2 block text-xs font-medium text-neutral-300"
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
//                     className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none transition duration-300 placeholder:text-neutral-600 focus:border-blue-500 focus:bg-blue-500/5"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="email"
//                     className="mb-2 block text-xs font-medium text-neutral-300"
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
//                     className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none transition duration-300 placeholder:text-neutral-600 focus:border-blue-500 focus:bg-blue-500/5"
//                   />
//                 </div>

//                 <div>
//                   <label
//                     htmlFor="message"
//                     className="mb-2 block text-xs font-medium text-neutral-300"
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
//                     className="w-full resize-none rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none transition duration-300 placeholder:text-neutral-600 focus:border-purple-500 focus:bg-purple-500/5"
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-2.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/20 active:scale-[0.98]"
//                 >
//                   Send Message
//                 </button>

//                 {submitted && (
//                   <p className="text-xs font-medium text-green-400">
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





"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import Navbar from "../components/ui/Navbar";
import { StarBackground } from "@/components/ui/star-background";
import { HeroTypewriter } from "@/components/ui/hero-typewriter";

const SKILLS = [
  {
    name: "React.js & Next.js",
    category: "Frontend & Tailwind CSS",
    icon: "⚛️",
    iconBg:
      "bg-gradient-to-br from-sky-100 to-blue-100 ring-1 ring-sky-200 dark:bg-none dark:ring-0",
    accentBar: "from-sky-500 to-blue-600",
    hoverClass:
      "hover:border-blue-400 hover:bg-white hover:shadow-[0_20px_44px_rgba(37,99,235,0.16)] dark:hover:border-blue-500/40 dark:hover:bg-blue-500/10 dark:hover:shadow-none",
  },
  {
    name: "Python",
    category: "Backend, FastAPI & Flask",
    icon: "🐍",
    iconBg:
      "bg-gradient-to-br from-amber-100 to-yellow-100 ring-1 ring-amber-200 dark:bg-none dark:ring-0",
    accentBar: "from-amber-400 to-orange-500",
    hoverClass:
      "hover:border-amber-400 hover:bg-white hover:shadow-[0_20px_44px_rgba(245,158,11,0.16)] dark:hover:border-yellow-500/40 dark:hover:bg-yellow-500/10 dark:hover:shadow-none",
  },
  {
    name: "Node.js & Express.js",
    category: "Backend Services & APIs",
    icon: "🟢",
    iconBg:
      "bg-gradient-to-br from-emerald-100 to-green-100 ring-1 ring-emerald-200 dark:bg-none dark:ring-0",
    accentBar: "from-emerald-500 to-green-600",
    hoverClass:
      "hover:border-emerald-400 hover:bg-white hover:shadow-[0_20px_44px_rgba(16,185,129,0.16)] dark:hover:border-green-500/40 dark:hover:bg-green-500/10 dark:hover:shadow-none",
  },
  {
    name: "TypeScript & JS",
    category: "Core Languages & SQL",
    icon: "💻",
    iconBg:
      "bg-gradient-to-br from-indigo-100 to-violet-100 ring-1 ring-indigo-200 dark:bg-none dark:ring-0",
    accentBar: "from-indigo-500 to-violet-600",
    hoverClass:
      "hover:border-indigo-400 hover:bg-white hover:shadow-[0_20px_44px_rgba(99,102,241,0.16)] dark:hover:border-indigo-500/40 dark:hover:bg-indigo-500/10 dark:hover:shadow-none",
  },
  {
    name: "PostgreSQL & MongoDB",
    category: "MySQL, Redis & Data Modeling",
    icon: "🗄️",
    iconBg:
      "bg-gradient-to-br from-cyan-100 to-teal-100 ring-1 ring-cyan-200 dark:bg-none dark:ring-0",
    accentBar: "from-cyan-500 to-teal-600",
    hoverClass:
      "hover:border-cyan-400 hover:bg-white hover:shadow-[0_20px_44px_rgba(6,182,212,0.16)] dark:hover:border-cyan-500/40 dark:hover:bg-cyan-500/10 dark:hover:shadow-none",
  },
  {
    name: "REST & Streaming APIs",
    category: "Validation & Error Handling",
    icon: "⚡",
    iconBg:
      "bg-gradient-to-br from-purple-100 to-fuchsia-100 ring-1 ring-purple-200 dark:bg-none dark:ring-0",
    accentBar: "from-purple-500 to-fuchsia-600",
    hoverClass:
      "hover:border-purple-400 hover:bg-white hover:shadow-[0_20px_44px_rgba(168,85,247,0.16)] dark:hover:border-purple-500/40 dark:hover:bg-purple-500/10 dark:hover:shadow-none",
  },
  {
    name: "JWT & OAuth 2.0",
    category: "API Security & Auth",
    icon: "🔐",
    iconBg:
      "bg-gradient-to-br from-pink-100 to-rose-100 ring-1 ring-pink-200 dark:bg-none dark:ring-0",
    accentBar: "from-pink-500 to-rose-600",
    hoverClass:
      "hover:border-pink-400 hover:bg-white hover:shadow-[0_20px_44px_rgba(236,72,153,0.16)] dark:hover:border-pink-500/40 dark:hover:bg-pink-500/10 dark:hover:shadow-none",
  },
  {
    name: "Docker, AWS & AI APIs",
    category: "Cloud, CI/CD & OpenAI/Gemini",
    icon: "☁️",
    iconBg:
      "bg-gradient-to-br from-teal-100 to-sky-100 ring-1 ring-teal-200 dark:bg-none dark:ring-0",
    accentBar: "from-teal-500 to-sky-600",
    hoverClass:
      "hover:border-teal-400 hover:bg-white hover:shadow-[0_20px_44px_rgba(20,184,166,0.16)] dark:hover:border-emerald-500/40 dark:hover:bg-emerald-500/10 dark:hover:shadow-none",
  },
];

const CERTIFICATIONS = [
  {
    title: "Senior Software Development Engineer",
    provider: "Technica Green Energy Pvt. Ltd.",
    description:
      "Built full-stack applications with React.js, Next.js, TypeScript, Node.js, and Python; designed RESTful APIs, worked with PostgreSQL, MySQL, and MongoDB, and collaborated with stakeholders on modular, reliable workflows.",
    year: "Jan 2024 – Oct 2026",
    icon: "🚀",
    iconBg:
      "bg-gradient-to-br from-cyan-100 to-sky-100 ring-1 ring-cyan-200 dark:bg-none dark:bg-cyan-500/10 dark:ring-0",
    providerColor: "text-cyan-700 dark:text-cyan-400",
    accentBar: "from-cyan-500 to-sky-500",
    hoverBorder:
      "hover:border-cyan-400 hover:shadow-[0_22px_48px_rgba(6,182,212,0.16)] dark:hover:border-cyan-500/40 dark:hover:shadow-none",
  },
  {
    title: "Software Development Engineer II (SDE II)",
    provider: "Technica Green Energy Pvt. Ltd.",
    description:
      "Developed backend functionality using Node.js, Express.js, and RESTful APIs; integrated frontend components, SQL/NoSQL databases (MySQL, PostgreSQL, MongoDB), structured error handling, and deployment support.",
    year: "Jan 2023 – Dec 2023",
    icon: "⚡",
    iconBg:
      "bg-gradient-to-br from-blue-100 to-indigo-100 ring-1 ring-blue-200 dark:bg-none dark:bg-blue-500/10 dark:ring-0",
    providerColor: "text-blue-700 dark:text-blue-400",
    accentBar: "from-blue-500 to-indigo-500",
    hoverBorder:
      "hover:border-blue-400 hover:shadow-[0_22px_48px_rgba(59,130,246,0.16)] dark:hover:border-blue-500/40 dark:hover:shadow-none",
  },
  {
    title: "Software Development Engineer I (SDE I)",
    provider: "Technica Green Energy Pvt. Ltd.",
    description:
      "Developed responsive web interfaces with React.js, JavaScript, HTML5, and CSS3; built reusable components, integrated REST APIs, handled JSON data, form validation, UI/API debugging, and Git/GitHub workflows.",
    year: "Jan 2022 – Dec 2022",
    icon: "💻",
    iconBg:
      "bg-gradient-to-br from-purple-100 to-violet-100 ring-1 ring-purple-200 dark:bg-none dark:bg-purple-500/10 dark:ring-0",
    providerColor: "text-purple-700 dark:text-purple-400",
    accentBar: "from-purple-500 to-violet-500",
    hoverBorder:
      "hover:border-purple-400 hover:shadow-[0_22px_48px_rgba(168,85,247,0.16)] dark:hover:border-purple-500/40 dark:hover:shadow-none",
  },
  {
    title: "Software Engineer",
    provider: "Launchcraft Web Solutions",
    description:
      "Developed and maintained website pages and features using HTML, CSS, and JavaScript; implemented responsive cross-browser layouts, resolved frontend defects, and supported technical documentation and updates.",
    year: "May 2016 – Dec 2018",
    icon: "🛠️",
    iconBg:
      "bg-gradient-to-br from-emerald-100 to-teal-100 ring-1 ring-emerald-200 dark:bg-none dark:bg-emerald-500/10 dark:ring-0",
    providerColor: "text-emerald-700 dark:text-emerald-400",
    accentBar: "from-emerald-500 to-teal-500",
    hoverBorder:
      "hover:border-emerald-400 hover:shadow-[0_22px_48px_rgba(16,185,129,0.16)] dark:hover:border-emerald-500/40 dark:hover:shadow-none",
  },
  {
    title: "MBA — Human Resource Management",
    provider: "MIT College, Pune",
    description:
      "Postgraduate degree strengthening stakeholder collaboration, business-to-technical translation, and operational alignment.",
    year: "2020 – 2022",
    icon: "🎓",
    iconBg:
      "bg-gradient-to-br from-pink-100 to-rose-100 ring-1 ring-pink-200 dark:bg-none dark:bg-pink-500/10 dark:ring-0",
    providerColor: "text-pink-700 dark:text-pink-400",
    accentBar: "from-pink-500 to-rose-500",
    hoverBorder:
      "hover:border-pink-400 hover:shadow-[0_22px_48px_rgba(236,72,153,0.16)] dark:hover:border-pink-500/40 dark:hover:shadow-none",
  },
  {
    title: "B.Tech — Electrical & Electronics Engineering",
    provider: "Jodhpur Institute of Engineering & Technology",
    description:
      "Undergraduate engineering degree building strong foundations in systems thinking, structured debugging, and problem-solving.",
    year: "2012 – 2016",
    icon: "⚙️",
    iconBg:
      "bg-gradient-to-br from-indigo-100 to-blue-100 ring-1 ring-indigo-200 dark:bg-none dark:bg-indigo-500/10 dark:ring-0",
    providerColor: "text-indigo-700 dark:text-indigo-400",
    accentBar: "from-indigo-500 to-blue-500",
    hoverBorder:
      "hover:border-indigo-400 hover:shadow-[0_22px_48px_rgba(99,102,241,0.16)] dark:hover:border-indigo-500/40 dark:hover:shadow-none",
  },
];

const PROJECTS = [
  {
    label: "Company Product · API Integration",
    title: "Documents Module – Streaming API Integration",
    description:
      "Integrated streaming API workflows and request/response handling for the company's Documents module, enabling authorized users to access and consume document content with access-controlled retrieval and structured error handling.",
    icon: "📄",
    bannerClass:
      "from-sky-200 via-blue-100 to-indigo-200 dark:from-blue-500/20 dark:via-transparent dark:to-purple-500/20",
    labelColor: "text-blue-700 dark:text-blue-400",
    hoverBorder:
      "hover:border-blue-400 hover:shadow-[0_24px_56px_rgba(37,99,235,0.18)] dark:hover:border-blue-500/40 dark:hover:shadow-none",
    demoUrl: "#contact",
    githubUrl: "#contact",
    tags: [
      {
        name: "React.js",
        className:
          "border border-blue-200 bg-blue-50 text-blue-700 dark:border-transparent dark:bg-blue-500/10 dark:text-blue-300",
      },
      {
        name: "REST & Streaming APIs",
        className:
          "border border-purple-200 bg-purple-50 text-purple-700 dark:border-transparent dark:bg-purple-500/10 dark:text-purple-300",
      },
      {
        name: "Backend Integration",
        className:
          "border border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-transparent dark:bg-cyan-500/10 dark:text-cyan-300",
      },
    ],
  },
  {
    label: "Full-Stack Web Application",
    title: "Full Stack Web Application",
    description:
      "Developed responsive application interfaces using React.js, Next.js, and TypeScript, integrating frontend components with backend APIs, PostgreSQL data structures, and modular, reusable component patterns.",
    icon: "💻",
    bannerClass:
      "from-violet-200 via-fuchsia-100 to-pink-200 dark:from-purple-500/20 dark:via-transparent dark:to-pink-500/20",
    labelColor: "text-purple-700 dark:text-purple-400",
    hoverBorder:
      "hover:border-purple-400 hover:shadow-[0_24px_56px_rgba(147,51,234,0.18)] dark:hover:border-purple-500/40 dark:hover:shadow-none",
    demoUrl: "#contact",
    githubUrl: "#contact",
    tags: [
      {
        name: "Next.js & React.js",
        className:
          "border border-blue-200 bg-blue-50 text-blue-700 dark:border-transparent dark:bg-blue-500/10 dark:text-blue-300",
      },
      {
        name: "TypeScript & Tailwind",
        className:
          "border border-purple-200 bg-purple-50 text-purple-700 dark:border-transparent dark:bg-purple-500/10 dark:text-purple-300",
      },
      {
        name: "PostgreSQL",
        className:
          "border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-transparent dark:bg-emerald-500/10 dark:text-emerald-300",
      },
    ],
  },
  {
    label: "AI & Backend Workflows",
    title: "AI-Enabled Application Integration",
    description:
      "Built API-based integrations connecting Python application workflows with OpenAI, Anthropic, and Gemini APIs, handling structured requests, JSON responses, and application-level data processing.",
    icon: "🤖",
    bannerClass:
      "from-cyan-200 via-teal-100 to-sky-200 dark:from-cyan-500/20 dark:via-transparent dark:to-blue-500/20",
    labelColor: "text-cyan-700 dark:text-cyan-400",
    hoverBorder:
      "hover:border-cyan-400 hover:shadow-[0_24px_56px_rgba(8,145,178,0.18)] dark:hover:border-cyan-500/40 dark:hover:shadow-none",
    demoUrl: "#contact",
    githubUrl: "#contact",
    tags: [
      {
        name: "Python & REST APIs",
        className:
          "border border-blue-200 bg-blue-50 text-blue-700 dark:border-transparent dark:bg-blue-500/10 dark:text-blue-300",
      },
      {
        name: "OpenAI & Anthropic",
        className:
          "border border-purple-200 bg-purple-50 text-purple-700 dark:border-transparent dark:bg-purple-500/10 dark:text-purple-300",
      },
      {
        name: "Gemini API",
        className:
          "border border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-transparent dark:bg-cyan-500/10 dark:text-cyan-300",
      },
    ],
  },
];

const AT_A_GLANCE = [
  {
    label: "Specialization",
    value: "Full-stack & REST APIs",
  },
  {
    label: "Core Stack",
    value: "Python, React, Next.js, Node.js",
  },
  {
    label: "Location",
    value: "Jodhpur, Rajasthan, India",
  },
  {
    label: "Work preference",
    value: "Remote / Full-time",
  },
  {
    label: "Availability",
    value: "Immediate Joiner",
  },
  {
    label: "Languages",
    value: "English and Hindi",
  },
];

export default function Home() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }
    setSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-sky-50 text-slate-900 transition-colors duration-500 dark:bg-black dark:text-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden px-6 py-24"
      >
        {/* Animated Sky / Stars Background */}
        <StarBackground />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-12 lg:flex-row">
          {/* Profile Image */}
          <div className="relative flex items-center justify-center">
            <Image
              src="/profile.jpg"
              alt="Punit Kanwar Rathore"
              width={520}
              height={620}
              priority
              className="relative z-10 h-auto w-[330px] object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.25)] sm:w-[380px] lg:w-[430px]"
            />
          </div>

          {/* Text Content */}
          <div className="flex w-full justify-center">
            <HeroTypewriter />
          </div>
        </div>
      </section>

      <div className="relative z-10 bg-gradient-to-b from-sky-50/90 via-white/95 to-slate-50/95 backdrop-blur-md transition-colors duration-500 dark:bg-none dark:backdrop-blur-none">
      {/* About Section */}
      <section
        id="about"
        className="relative overflow-hidden px-6 py-24"
      >
        <div className="pointer-events-none absolute left-[-10%] top-[15%] h-80 w-80 animate-[auroraFloat_11s_ease-in-out_infinite] rounded-full bg-sky-300/35 blur-[100px] dark:animate-none dark:bg-blue-600/10" />
        <div className="pointer-events-none absolute bottom-[10%] right-[-10%] h-80 w-80 animate-[auroraFloatReverse_13s_ease-in-out_infinite] rounded-full bg-violet-300/30 blur-[100px] dark:animate-none dark:bg-purple-600/10" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mb-14 text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-600 dark:text-blue-400">
              About Me
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Get to know{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-[length:200%_100%] bg-clip-text text-transparent animate-[gradientFlow_5s_ease_infinite] dark:from-blue-400 dark:via-blue-400 dark:to-purple-400">
                me
              </span>
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500 dark:from-blue-500 dark:to-purple-500" />
          </motion.div>

          <div className="grid items-start gap-10 lg:grid-cols-[1.25fr_0.95fr]">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="space-y-5"
            >
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Building reliable software{" "}
                <span className="text-blue-600 dark:text-blue-400">
                  across the stack.
                </span>
              </h3>

              <p className="text-base leading-7 text-slate-700 dark:text-neutral-300">
                I&apos;m a Full Stack Software Engineer with experience developing
                web applications, backend services, and RESTful APIs. Skilled in
                Python, JavaScript, TypeScript, React.js, Next.js, Node.js, and
                Express.js, I connect frontend experiences with database-driven
                backend workflows.
              </p>

              <p className="text-sm leading-7 text-slate-600 dark:text-neutral-400 sm:text-base">
                Across roles from Software Engineer to Senior Software Development
                Engineer, I have built reusable components, applied modular
                architecture, implemented request validation and structured error
                handling, and collaborated with stakeholders to turn business
                requirements into reliable software solutions.
              </p>

              <p className="text-sm leading-7 text-slate-600 dark:text-neutral-400 sm:text-base">
                I work with PostgreSQL, MySQL, MongoDB, and Redis for data
                modeling and storage, alongside API security concepts (JWT,
                OAuth 2.0), Docker fundamentals, AWS and Vercel deployment
                workflows, Power BI reporting, and AI integrations using OpenAI,
                Anthropic, and Gemini APIs.
              </p>

              <p className="text-sm leading-7 text-slate-600 dark:text-neutral-400 sm:text-base">
                I hold an MBA in Human Resource Management from MIT College,
                Pune and a B.Tech in Electrical &amp; Electronics Engineering from
                Jodhpur Institute of Engineering &amp; Technology.
              </p>
            </motion.div>

            {/* Right At a Glance Card */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="group relative"
            >
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-sky-400/35 via-blue-400/30 to-violet-400/35 opacity-75 blur-lg transition duration-500 group-hover:opacity-100 dark:from-blue-500/20 dark:via-blue-500/20 dark:to-purple-500/20 dark:opacity-70" />

              <div className="relative rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_18px_45px_rgba(37,99,235,0.08)] backdrop-blur-xl transition duration-500 group-hover:-translate-y-1 dark:border-white/10 dark:bg-[#090b10]/90 dark:shadow-none sm:p-7">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                  At a glance
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-neutral-400 sm:text-sm">
                  The systems and teams I work best with
                </p>

                <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                  {AT_A_GLANCE.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-200/80 bg-gradient-to-br from-slate-50 to-sky-50/70 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md hover:shadow-blue-500/10 dark:border-white/[0.08] dark:bg-none dark:bg-white/[0.025] dark:hover:translate-y-0 dark:hover:border-white/20 dark:hover:bg-white/[0.04] dark:hover:shadow-none"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-blue-700 dark:font-medium dark:normal-case dark:tracking-normal dark:text-neutral-400">
                        {item.label}
                      </p>
                      <p className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="relative overflow-hidden px-6 py-24"
      >
        <div className="pointer-events-none absolute left-[-10%] top-[20%] h-80 w-80 animate-[auroraFloatReverse_12s_ease-in-out_infinite] rounded-full bg-cyan-300/30 blur-[100px] dark:animate-none dark:bg-blue-600/10" />
        <div className="pointer-events-none absolute bottom-[10%] right-[-10%] h-80 w-80 animate-[auroraFloat_10s_ease-in-out_infinite] rounded-full bg-indigo-300/30 blur-[100px] dark:animate-none dark:bg-purple-600/10" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mb-14 text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-600 dark:text-blue-400">
              My Skills
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Technologies I{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-[length:200%_100%] bg-clip-text text-transparent animate-[gradientFlow_5s_ease_infinite] dark:from-blue-400 dark:via-blue-400 dark:to-purple-400">
                work with
              </span>
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500 dark:from-blue-500 dark:to-purple-500" />
          </motion.div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {SKILLS.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.05,
                  ease: "easeOut",
                }}
                className={`group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-6 text-center shadow-[0_10px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl transition duration-300 hover:-translate-y-2 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none ${skill.hoverClass}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:hidden ${skill.accentBar}`}
                />
                <div
                  className={`mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl text-3xl transition duration-300 group-hover:scale-110 group-hover:-rotate-3 dark:h-auto dark:w-auto dark:rounded-none dark:text-4xl dark:group-hover:rotate-0 ${skill.iconBg}`}
                >
                  {skill.icon}
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                  {skill.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-slate-600 dark:font-normal dark:text-neutral-400">
                  {skill.category}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Education Section */}
      <section
        id="certifications"
        className="relative overflow-hidden px-6 py-24"
      >
        <div className="pointer-events-none absolute left-[-10%] top-[20%] h-80 w-80 animate-[auroraFloat_13s_ease-in-out_infinite] rounded-full bg-purple-300/30 blur-[100px] dark:animate-none dark:bg-purple-600/10" />
        <div className="pointer-events-none absolute bottom-[10%] right-[-10%] h-80 w-80 animate-[auroraFloatReverse_11s_ease-in-out_infinite] rounded-full bg-amber-200/35 blur-[100px] dark:animate-none dark:bg-blue-600/10" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mb-14 text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-purple-600 dark:text-purple-400">
              Background
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Experience &amp;{" "}
              <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 bg-[length:200%_100%] bg-clip-text text-transparent animate-[gradientFlow_5s_ease_infinite] dark:from-purple-400 dark:via-purple-400 dark:to-blue-400">
                Education
              </span>
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-purple-600 via-fuchsia-500 to-blue-500 dark:from-purple-500 dark:to-blue-500" />
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: "easeOut",
                }}
                className={`group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 p-7 shadow-[0_12px_36px_rgba(15,23,42,0.06)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none ${cert.hoverBorder}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-80 transition-opacity duration-300 group-hover:opacity-100 dark:hidden ${cert.accentBar}`}
                />
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl text-2xl transition duration-300 group-hover:scale-110 group-hover:rotate-3 dark:group-hover:rotate-0 ${cert.iconBg}`}
                >
                  {cert.icon}
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {cert.title}
                </h3>
                <p className={`mt-2 text-sm font-semibold ${cert.providerColor}`}>
                  {cert.provider}
                </p>
                <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-neutral-400">
                  {cert.description}
                </p>
                <p className="mt-5 text-xs font-semibold text-slate-500 dark:font-normal dark:text-neutral-500">
                  {cert.year}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="relative overflow-hidden px-6 py-24"
      >
        <div className="pointer-events-none absolute left-[-10%] top-[20%] h-80 w-80 animate-[auroraFloatReverse_12s_ease-in-out_infinite] rounded-full bg-sky-300/35 blur-[100px] dark:animate-none dark:bg-blue-600/10" />
        <div className="pointer-events-none absolute bottom-[10%] right-[-10%] h-80 w-80 animate-[auroraFloat_11s_ease-in-out_infinite] rounded-full bg-pink-300/30 blur-[100px] dark:animate-none dark:bg-purple-600/10" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mb-14 text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-600 dark:text-blue-400">
              My Projects
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Things I&apos;ve{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-[length:200%_100%] bg-clip-text text-transparent animate-[gradientFlow_5s_ease_infinite] dark:from-blue-400 dark:via-blue-400 dark:to-purple-400">
                built
              </span>
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500 dark:from-blue-500 dark:to-purple-500" />
          </motion.div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                className={`group overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-[0_14px_40px_rgba(15,23,42,0.07)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none ${project.hoverBorder}`}
              >
                <div
                  className={`relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br ${project.bannerClass}`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition duration-700 group-hover:translate-x-full dark:via-white/10"
                  />
                  <span className="relative text-6xl transition duration-500 group-hover:scale-110 group-hover:-rotate-3 dark:group-hover:rotate-0">
                    {project.icon}
                  </span>
                </div>

                <div className="p-7">
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider ${project.labelColor}`}
                  >
                    {project.label}
                  </p>

                  <h3 className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-neutral-400">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag.name}
                        className={`rounded-full px-3 py-1 text-xs font-medium dark:font-normal ${tag.className}`}
                      >
                        {tag.name}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex gap-3">
                    <a
                      href={project.demoUrl}
                      className="rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-500/20 transition hover:-translate-y-0.5 hover:from-blue-500 hover:to-indigo-500 dark:bg-none dark:bg-white dark:text-black dark:shadow-none dark:hover:translate-y-0 dark:hover:bg-neutral-200"
                    >
                      Case Details
                    </a>

                    <a
                      href={project.githubUrl}
                      className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:bg-blue-50 dark:border-white/10 dark:bg-transparent dark:text-white dark:hover:border-white/10 dark:hover:bg-white/10"
                    >
                      Inquire
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="relative overflow-hidden px-6 py-24"
      >
        <div className="pointer-events-none absolute left-[-10%] top-[20%] h-80 w-80 animate-[auroraFloat_10s_ease-in-out_infinite] rounded-full bg-sky-300/35 blur-[100px] dark:animate-pulse dark:bg-blue-600/10" />
        <div className="pointer-events-none absolute bottom-[10%] right-[-10%] h-80 w-80 animate-[auroraFloatReverse_12s_ease-in-out_infinite] rounded-full bg-violet-300/35 blur-[100px] dark:animate-pulse dark:bg-purple-600/10" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mb-14 text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400">
              Get In Touch
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Let&apos;s{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-[length:200%_100%] bg-clip-text text-transparent animate-[gradientFlow_5s_ease_infinite] dark:from-blue-400 dark:via-blue-400 dark:to-purple-400">
                connect
              </span>
            </h2>

            <div className="mx-auto mt-4 h-1 w-14 animate-pulse rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500 dark:from-blue-500 dark:to-purple-500" />

            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-slate-600 dark:text-neutral-400">
              Looking for a Full Stack Software Engineer skilled in Python,
              React.js, Next.js, Node.js, and RESTful APIs? Feel free to reach
              out directly.
            </p>
          </motion.div>

          <div className="mx-auto grid max-w-5xl gap-7 lg:grid-cols-2">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="rounded-2xl border border-slate-200/90 bg-white/95 p-7 shadow-[0_14px_40px_rgba(15,23,42,0.07)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-blue-400 hover:shadow-[0_22px_50px_rgba(37,99,235,0.16)] dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:hover:border-blue-500/30 dark:hover:bg-white/[0.06] dark:hover:shadow-none"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                Let&apos;s work together
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-neutral-400">
                Immediate joiner open to remote and full-time software
                engineering roles, full-stack web applications, and API
                integrations.
              </p>

              <div className="mt-7 space-y-4">
                <a
                  href="mailto:punitkanwar8503@gmail.com"
                  className="group flex items-center gap-4 rounded-xl border border-slate-200/80 bg-slate-50/90 p-4 transition duration-300 hover:translate-x-2 hover:border-blue-300 hover:bg-blue-50/80 dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-white/5 dark:hover:bg-blue-500/10"
                >
                  <span className="text-lg transition duration-300 group-hover:scale-125">
                    📧
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:font-normal dark:text-neutral-500">
                      Email
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 dark:font-medium dark:text-white">
                      punitkanwar8503@gmail.com
                    </p>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/punit-kanwar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-slate-200/80 bg-slate-50/90 p-4 transition duration-300 hover:translate-x-2 hover:border-cyan-300 hover:bg-cyan-50/80 dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-white/5 dark:hover:bg-cyan-500/10"
                >
                  <span className="text-lg transition duration-300 group-hover:scale-125">
                    🔗
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:font-normal dark:text-neutral-500">
                      LinkedIn
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 dark:font-medium dark:text-white">
                      linkedin.com/in/punit-kanwar
                    </p>
                  </div>
                </a>

                <div className="group flex items-center gap-4 rounded-xl border border-slate-200/80 bg-slate-50/90 p-4 transition duration-300 hover:translate-x-2 hover:border-purple-300 hover:bg-purple-50/80 dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-white/5 dark:hover:bg-purple-500/10">
                  <span className="text-lg transition duration-300 group-hover:scale-125">
                    📍
                  </span>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:font-normal dark:text-neutral-500">
                      Location &amp; Phone
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 dark:font-medium dark:text-white">
                      Jodhpur, Rajasthan, India · +91 8094365101
                    </p>
                  </div>
                </div>

                <div className="group flex items-center gap-4 rounded-xl border border-emerald-200/80 bg-emerald-50/80 p-4 transition duration-300 hover:translate-x-2 hover:border-emerald-300 hover:bg-emerald-100/70 dark:border-white/5 dark:bg-white/[0.03] dark:hover:border-white/5 dark:hover:bg-green-500/10">
                  <span className="animate-pulse text-lg">🟢</span>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:font-normal dark:text-neutral-500">
                      Availability
                    </p>
                    <p className="mt-1 text-sm font-semibold text-emerald-700 dark:font-medium dark:text-green-400">
                      Immediate Joiner · Remote / Full-time
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
              className="rounded-2xl border border-slate-200/90 bg-white/95 p-7 shadow-[0_14px_40px_rgba(15,23,42,0.07)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-purple-400 hover:shadow-[0_22px_50px_rgba(147,51,234,0.16)] dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none dark:hover:border-purple-500/30 dark:hover:bg-white/[0.06] dark:hover:shadow-none"
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                Send me a message
              </h3>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-semibold text-slate-700 dark:font-medium dark:text-neutral-300"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-300/90 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-black/30 dark:text-white dark:placeholder:text-neutral-600 dark:focus:border-blue-500 dark:focus:bg-blue-500/5 dark:focus:ring-0"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-semibold text-slate-700 dark:font-medium dark:text-neutral-300"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="your@email.com"
                    className="w-full rounded-xl border border-slate-300/90 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-white/10 dark:bg-black/30 dark:text-white dark:placeholder:text-neutral-600 dark:focus:border-blue-500 dark:focus:bg-blue-500/5 dark:focus:ring-0"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-xs font-semibold text-slate-700 dark:font-medium dark:text-neutral-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    placeholder="Tell me about your project..."
                    className="w-full resize-none rounded-xl border border-slate-300/90 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/10 dark:border-white/10 dark:bg-black/30 dark:text-white dark:placeholder:text-neutral-600 dark:focus:border-purple-500 dark:focus:bg-purple-500/5 dark:focus:ring-0"
                  />
                </div>

                <button
                  type="submit"
                  className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/30 active:scale-[0.98] dark:from-blue-500 dark:via-blue-500 dark:to-purple-500 dark:shadow-none dark:hover:shadow-lg dark:hover:shadow-blue-500/20"
                >
                  <span className="relative z-10">Send Message</span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition duration-700 group-hover:translate-x-full"
                  />
                </button>

                {submitted && (
                  <p className="text-xs font-semibold text-emerald-700 dark:font-medium dark:text-green-400">
                    Message ready! Connect a backend API or email service to send it live.
                  </p>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>
      </div>
    </main>
  );
}

