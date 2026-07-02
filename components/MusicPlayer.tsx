"use client";

import { useRef, useState } from "react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setPlaying(!playing);
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/birthday.mp3"
        loop
      />

      <button
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 rounded-full bg-pink-500 px-6 py-3 text-white shadow-xl hover:bg-pink-600"
      >
        {playing ? "⏸ Pause Music" : "▶ Play Music"}
      </button>
    </>
  );
}