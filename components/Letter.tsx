"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaEnvelope, FaHeart } from "react-icons/fa";

export default function Letter() {
  const [open, setOpen] = useState(false);

  return (
    <section
      className="relative bg-gradient-to-b from-rose-50 to-pink-100 py-24 px-6 overflow-hidden"
    >
      <div className="mx-auto max-w-4xl text-center">

        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-pink-600"
        >
          A Letter For You 💌
        </motion.h2>

        <p className="mt-5 text-gray-600">
          Some feelings are easier to write than to say.
        </p>

        {!open && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: .95 }}
            onClick={() => setOpen(true)}
            className="mt-16 flex flex-col items-center mx-auto"
          >
            <FaEnvelope className="text-8xl text-pink-500" />

            <span className="mt-4 text-xl font-semibold text-pink-600">
              Click to Open
            </span>
          </motion.button>
        )}

        <AnimatePresence>

          {open && (

            <motion.div
              initial={{ opacity: 0, scale: .9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mt-16 rounded-3xl bg-white p-10 shadow-2xl relative overflow-hidden"
            >

              {[...Array(15)].map((_, index) => (

                <FaHeart
                  key={index}
                  className="absolute text-pink-300 animate-pulse"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    fontSize: `${10 + Math.random() * 20}px`,
                  }}
                />

              ))}

              <motion.div
                initial={{ y: 40 }}
                animate={{ y: 0 }}
                transition={{ duration: .8 }}
              >

                <h3 className="text-3xl font-bold text-pink-600 mb-8">
                  Dear Areeba ❤️
                </h3>

                <div className="space-y-6 text-left text-lg leading-9 text-gray-700">

                  <p>
                    Happy Birthday to the most amazing best friend anyone could
                    ever ask for.
                  </p>

                  <p>
                    Thank you for every laugh, every late-night conversation,
                    every silly moment, and every memory we've created together.
                  </p>

                  <p>
                    You have always supported me when I needed someone, made me
                    smile when I was down, and reminded me what true friendship
                    feels like.
                  </p>

                  <p>
                    I hope today brings you endless happiness because you truly
                    deserve every beautiful thing life has to offer.
                  </p>

                  <p>
                    No matter where life takes us, I hope we continue creating
                    memories together and stay best friends forever.
                  </p>

                  <p className="text-pink-600 font-semibold text-xl pt-4">
                    Happy Birthday once again ❤️
                  </p>

                  <p className="font-bold">
                    — Your Best Friend 🌸
                  </p>

                </div>

              </motion.div>

            </motion.div>

          )}

        </AnimatePresence>

      </div>
    </section>
  );
}