// "use client";

// import { useState } from "react";
// import { motion } from "framer-motion";

// export default function Proposal() {
//   const [accepted, setAccepted] = useState(false);

//   if (accepted) {
//     return (
//       <section className="min-h-screen flex items-center justify-center">

//         <motion.div
//           initial={{ scale: 0 }}
//           animate={{ scale: 1 }}
//           className="text-center"
//         >
//           <div className="text-8xl mb-8">
//             ❤️
//           </div>

//           <h2 className="text-6xl font-bold">
//             Thank You
//           </h2>

//           <p className="text-purple-300 mt-6 text-xl">
//             You made this moment unforgettable.
//           </p>
//         </motion.div>

//       </section>
//     );
//   }

//   return (
//     <section className="py-40 text-center px-4">

//       <h2 className="text-5xl md:text-7xl font-bold">
//         Saina Fatima
//       </h2>

//       <p className="mt-8 text-purple-300 text-2xl">
//         Would you like to begin this journey with me?
//       </p>

//       <div className="mt-12 flex justify-center gap-5 flex-wrap">

//         <button
//           onClick={() => setAccepted(true)}
//           className="px-12 py-5 rounded-full bg-purple-600 hover:bg-purple-500 transition text-lg"
//         >
//           Yes ❤️
//         </button>

//         {/* <button
//           className="px-12 py-5 rounded-full border border-purple-300 text-purple-300"
//         >
//           Not Yet
//         </button> */}
//         <button
//   onClick={() =>
//     alert(
//       "That's completely okay ❤️\n\nTake all the time you need. What matters most to me is your happiness."
//     )
//   }
//   className="px-12 py-5 rounded-full border border-purple-300 text-purple-300 hover:bg-purple-300 hover:text-black transition"
// >
//   Not Yet
// </button>

//       </div>

//     </section>
//   );
// }



"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Proposal() {
  const [status, setStatus] = useState("");

  if (status === "yes") {
    return (
      <section className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center"
        >
          <div className="text-8xl mb-8">❤️</div>

          <h2 className="text-6xl font-bold">
            Thank You
          </h2>

          <p className="text-purple-300 mt-6 text-xl">
            You made this moment unforgettable.
          </p>
        </motion.div>
      </section>
    );
  }

  if (status === "notyet") {
    return (
      <section className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl px-6"
        >
          <div className="text-8xl mb-8">🌷</div>

          <h2 className="text-5xl font-bold">
            That's Completely Okay
          </h2>

          <p className="text-slate-300 mt-8 text-xl leading-8">
            I didn't create this page to pressure you.
            <br /><br />
            I created it because I wanted to be honest about
            how special you are to me.
            <br /><br />
            Take all the time you need.
            Your happiness will always matter more than the answer.
          </p>

          <p className="text-purple-300 mt-10 text-lg">
            — Akeel Ahmad
          </p>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="py-40 text-center px-4">

      <h2 className="text-5xl md:text-7xl font-bold">
        Saina Fatima
      </h2>

      <p className="mt-8 text-purple-300 text-2xl">
        Would you like to begin this journey with me?
      </p>

      <div className="mt-12 flex justify-center gap-5 flex-wrap">

        <button
          onClick={() => setStatus("yes")}
          className="px-12 py-5 rounded-full bg-purple-600 hover:bg-purple-500 transition text-lg"
        >
          Yes ❤️
        </button>

        <button
          onClick={() => setStatus("notyet")}
          className="px-12 py-5 rounded-full border border-purple-300 text-purple-300 hover:bg-purple-300 hover:text-black transition text-lg"
        >
          Not Yet
        </button>

      </div>

    </section>
  );
}