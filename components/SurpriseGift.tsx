"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import confetti from "canvas-confetti";
import { FaHeart } from "react-icons/fa";

export default function SurpriseGift() {
  const [opened, setOpened] = useState(false);

  const openGift = () => {
    if (opened) return;

    setOpened(true);

    confetti({
      particleCount: 250,
      spread: 140,
      origin: { y: 0.6 },
    });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-pink-100 to-rose-50 py-24">

      <div className="mx-auto max-w-4xl px-6 text-center">

        <h2 className="text-5xl font-bold text-pink-600">
          One Last Surprise 🎁
        </h2>

        <p className="mt-5 text-gray-600">
          This gift is waiting just for you.
        </p>

        {/* Gift */}

        <motion.div
          whileHover={{
            scale: 1.05,
            rotate: -2,
          }}
          whileTap={{
            scale: .95,
          }}
          onClick={openGift}
          className="mx-auto mt-20 cursor-pointer"
        >

          <div className="relative mx-auto h-60 w-60">

            {/* Lid */}

            <motion.div
              animate={
                opened
                  ? {
                      rotate: -25,
                      y: -45,
                    }
                  : {}
              }
              transition={{
                duration: .8,
              }}
              className="absolute top-0 z-20 h-14 w-full rounded-t-xl bg-red-500"
            />

            {/* Ribbon */}

            <div className="absolute left-1/2 top-0 z-30 h-full w-6 -translate-x-1/2 bg-yellow-300"></div>

            {/* Box */}

            <div className="absolute bottom-0 h-48 w-full rounded-xl bg-pink-500 shadow-2xl"></div>

          </div>

        </motion.div>

        <AnimatePresence>

          {opened && (

            <motion.div
              initial={{
                opacity:0,
                y:60,
              }}
              animate={{
                opacity:1,
                y:0,
              }}
              className="relative mt-16 rounded-3xl bg-white p-10 shadow-2xl"
            >

              {[...Array(20)].map((_, i) => (

                <FaHeart
                  key={i}
                  className="absolute animate-bounce text-pink-300"
                  style={{
                    left: `${Math.random()*100}%`,
                    top: `${Math.random()*100}%`,
                    fontSize:`${10+Math.random()*25}px`,
                  }}
                />

              ))}

              <h3 className="text-4xl font-bold text-pink-600">
                🎉 Surprise! 🎉
              </h3>

              <p className="mx-auto mt-8 max-w-2xl text-lg leading-9 text-gray-700">

                Thank you for being the most wonderful best friend.

                <br /><br />

                I hope your birthday is filled with happiness,
                laughter, success, love, and countless beautiful
                memories.

                <br /><br />

                You deserve the entire world.

                ❤️

              </p>

            </motion.div>

          )}

        </AnimatePresence>

      </div>

    </section>
  );
}