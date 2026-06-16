"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const photos = [
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/3.jpg",
  "/images/4.jpg",
  "/images/5.jpg",
  "/images/6.jpg",
];

export default function Gallery() {
  return (
    <section className="py-32 px-6">

      <h2 className="text-center text-5xl font-bold mb-20">
        Just You
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {photos.map((photo, index) => (
          <motion.div
            key={index}
            whileHover={{
              scale: 1.05,
              rotate: 1,
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden rounded-3xl border border-white/10"
          >
            <Image
              src={photo}
              alt=""
              width={500}
              height={700}
              className="w-full h-[550px] object-cover"
            />
          </motion.div>
        ))}

      </div>

    </section>
  );
}