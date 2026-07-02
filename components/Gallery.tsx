"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gallery } from "@/data/gallery";

type Photo = (typeof gallery)[number];

export default function Gallery() {
  const [selected, setSelected] = useState<Photo | null>(null);

  return (
    <section
      id="gallery"
      className="bg-white py-20 px-6"
    >
      <div className="mx-auto max-w-7xl">

        <h2 className="mb-4 text-center text-5xl font-bold text-pink-600">
          Our Beautiful Memories ❤️
        </h2>

        <p className="mx-auto mb-14 max-w-2xl text-center text-gray-600">
          Every picture tells a story, and every story reminds me how lucky I
          am to have you as my best friend.
          <br /><br />
          Every chapter of our friendship is worth remembering.
        </p>

        {/* Gallery Grid */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {gallery.map((photo) => (

            <motion.div
              key={photo.id}
              whileHover={{
                scale: 1.03,
                y: -8,
              }}
              className="cursor-pointer overflow-hidden rounded-3xl bg-white shadow-lg"
              onClick={() => setSelected(photo)}
            >

              <div className="relative h-80 w-full">

                <Image
                  src={photo.image}
                  alt={photo.title}
                  fill
                  className="object-cover transition duration-500 hover:scale-110"
                />

              </div>

              <div className="p-5">

                <span className="text-sm font-semibold text-pink-500">
                    {photo.year}
                </span>

                <h3 className="text-xl font-semibold text-pink-600">
                  {photo.title}
                </h3>

                <p className="mt-2 text-gray-600">
                  {photo.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

      {/* Modal */}

      <AnimatePresence>

        {selected && (

          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >

            <motion.div
              initial={{ scale: .8 }}
              animate={{ scale: 1 }}
              exit={{ scale: .8 }}
              transition={{ duration: .3 }}
              className="relative w-full max-w-4xl"
            >

              <div className="relative h-[80vh] w-full overflow-hidden rounded-3xl">

                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  className="object-contain"
                />

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </section>
  );
}