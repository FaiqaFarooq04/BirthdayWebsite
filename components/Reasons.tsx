"use client";

import { motion } from "framer-motion";
import { reasons } from "@/data/reasons";

export default function Reasons() {
  return (
    <section className="bg-gradient-to-b from-white to-pink-50 py-24 px-6">
      <div className="mx-auto max-w-7xl">

        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-5xl font-bold text-pink-600"
        >
          Why You're So Special ❤️
        </motion.h2>

        <p className="mx-auto mt-5 max-w-2xl text-center text-gray-600">
          These are a few reasons why I'm grateful to
          have you in my life.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {reasons.map((reason, index) => {

            const Icon = reason.icon;

            return (

              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="rounded-3xl border border-pink-100 bg-white p-8 shadow-lg transition-shadow hover:shadow-2xl"
              >

                <motion.div
                  whileHover={{
                    rotate: 10,
                    scale: 1.2,
                  }}
                  className="mb-6 inline-flex rounded-full bg-pink-100 p-5"
                >
                  <Icon className="text-4xl text-pink-500" />
                </motion.div>

                <h3 className="text-2xl font-bold text-pink-600">
                  {reason.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-600">
                  {reason.description}
                </p>

              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
}