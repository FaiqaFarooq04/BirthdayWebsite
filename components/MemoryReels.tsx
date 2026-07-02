"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { videos } from "@/data/videos";

export default function MemoryReels() {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const handlePlay = (currentIndex: number) => {
    videoRefs.current.forEach((video, index) => {
      if (index !== currentIndex && video) {
        video.pause();
        video.currentTime = 0;
      }
    });
  };

  return (
    <section
      id="videos"
      className="bg-gradient-to-b from-pink-50 via-rose-100 to-pink-50 py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-5xl font-bold text-pink-600">
            Moments in Motion 🎥
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
            Some memories deserve more than a picture.
          </p>
        </motion.div>

        {/* Videos */}

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">

          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <video
                ref={(el) => {
                  videoRefs.current[index] = el;
                }}
                controls
                playsInline
                preload="metadata"
                onPlay={() => handlePlay(index)}
                className="aspect-[9/16] w-full object-contain"
              >
                <source src={video.src} type="video/mp4" />
              </video>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}