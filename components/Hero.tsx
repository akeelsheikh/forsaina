// "use client";

// import { motion } from "framer-motion";

// export default function Hero() {
//   return (
//     <section className="min-h-screen flex items-center justify-center relative overflow-hidden">

//       <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950" />

//       <div className="absolute w-[600px] h-[600px] bg-purple-500/20 blur-[150px] rounded-full -top-20 -left-20" />

//       <div className="absolute w-[500px] h-[500px] bg-violet-400/20 blur-[150px] rounded-full bottom-0 right-0" />

//       <motion.div
//         initial={{ opacity: 0, y: 80 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1.5 }}
//         className="relative z-10 text-center px-4"
//       >
//         <p className="uppercase tracking-[8px] text-purple-300">
//           A Special Page
//         </p>

//         <h1 className="text-6xl md:text-8xl font-bold mt-6">
//           For
//           <span className="text-purple-300"> Saina Fatima</span>
//         </h1>

//         <p className="mt-8 text-slate-300 text-xl max-w-2xl mx-auto">
//           Some people become memories.
//           <br />
//           You became a feeling.
//         </p>
//       </motion.div>
//     </section>
//   );
// }



"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950" />

      <div className="absolute w-[700px] h-[700px] bg-purple-500/20 blur-[180px] rounded-full -top-40 -left-40" />
      <div className="absolute w-[600px] h-[600px] bg-violet-400/20 blur-[180px] rounded-full bottom-0 right-0" />

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.3 }}
        className="relative z-10 text-center px-6 max-w-4xl"
      >
        <p className="uppercase tracking-[12px] text-purple-300 text-sm md:text-base">
          FOR SAINA FATIMA
        </p>

        <h1 className="text-5xl md:text-8xl font-bold mt-8 text-white">
          Hi Saina,
        </h1>

        <p className="mt-10 text-lg md:text-2xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
          <i>Before you, days simply came and went.</i>
          <br />
         <i> After you, they became memories.</i>
          <br />
          <i>And every memory gave me another reason to smile.</i>
        </p>

        <p className="mt-8 text-purple-300 text-lg italic">
          — Akeel Ahmad
        </p>

        <div className="mt-16 text-purple-300 text-3xl animate-bounce">
          ↓
        </div>
      </motion.div>

    </section>
  );
}