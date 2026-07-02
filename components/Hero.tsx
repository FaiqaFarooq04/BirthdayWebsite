"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import Balloon from "./Balloon";
import { TypeAnimation } from "react-type-animation";
import Sparkles from "./Sparkles";


export default function Hero() {

    useEffect(() => {
        confetti({
            particleCount: 180,
            spread: 120,
            origin: { y: 0.6 },
        });
    }, []);

const balloons = [
  { left: "2%", color: "#ff5f9e", size: 65, delay: 0, duration: 14 },
  { left: "8%", color: "#ffd166", size: 90, delay: 2, duration: 16 },
  { left: "15%", color: "#7dd3fc", size: 70, delay: 4, duration: 15 },
  { left: "22%", color: "#fb7185", size: 100, delay: 1, duration: 18 },
  { left: "30%", color: "#c084fc", size: 80, delay: 5, duration: 14 },
  { left: "38%", color: "#6ee7b7", size: 75, delay: 3, duration: 17 },
  { left: "46%", color: "#ff9ec4", size: 95, delay: 6, duration: 15 },
  { left: "54%", color: "#60a5fa", size: 70, delay: 2, duration: 16 },
  { left: "62%", color: "#fbbf24", size: 85, delay: 7, duration: 18 },
  { left: "70%", color: "#ec4899", size: 100, delay: 4, duration: 15 },
  { left: "78%", color: "#34d399", size: 75, delay: 1, duration: 17 },
  { left: "86%", color: "#a78bfa", size: 80, delay: 5, duration: 16 },
  { left: "94%", color: "#fb7185", size: 70, delay: 8, duration: 18 },
];

    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100">

            <Sparkles />

            {/* Balloons */}
<div className="absolute inset-0 overflow-hidden">

  {balloons.map((balloon, index) => (
    <Balloon
      key={index}
      color={balloon.color}
      left={balloon.left}
      size={balloon.size}
      delay={balloon.delay}
      duration={balloon.duration}
    />
  ))}

</div>

            {/* Hearts */}

            <FaHeart className="absolute left-10 top-20 text-pink-400 text-4xl animate-bounce" />

            <FaHeart className="absolute right-12 top-32 text-rose-400 text-4xl animate-pulse" />

            <FaHeart className="absolute bottom-20 left-24 text-pink-300 text-5xl animate-bounce" />

            <FaHeart className="absolute bottom-28 right-20 text-rose-300 text-4xl animate-pulse" />

            {/* Glass Card */}

            <motion.div
                initial={{ opacity: 0, scale: .8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="backdrop-blur-lg bg-white/40 border border-white/30 rounded-3xl shadow-2xl p-10 text-center max-w-2xl mx-6"
            >
                <h1 className="text-6xl font-extrabold text-pink-600 mb-5">
                    Happy Birthday
                </h1>

                <TypeAnimation
                    sequence={[
                        "Areeba ❤️",
                        2000,
                        "My Best Friend ❤️",
                        2000,
                        "My Favorite Human ❤️",
                        2000,
                    ]}
                    wrapper="span"
                    speed={40}
                    repeat={Infinity}
                    className="text-4xl font-bold text-rose-500"
                />

                <p className="mt-8 text-gray-700 leading-8">
                    Every smile of yours makes the world brighter.
                    Today is your day, and I hope this little surprise
                    reminds you how important you are to me.
                </p>

                <motion.a
                    href="#countdown"
                    whileHover={{
                        scale: 1.1,
                        boxShadow: "0 0 30px rgb(236 72 153)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-10 inline-block rounded-full bg-pink-500 px-10 py-4 text-lg font-semibold text-white"
                >
                    🎁 Open Surprise
                </motion.a>

            </motion.div>

        </section>
    );
}