"use client";

import { useRouter } from "next/navigation";
import { useGameStore } from "../lib/gameStore";

export default function MainMenuClient() {
  const router = useRouter();
  const resetGame = useGameStore((state) => state.resetGame);

  return (
    <div className="flex flex-wrap gap-3">
      <button
      className="button-primary font-display text-2xl tracking-[0.18em] px-10 py-4 rounded-full shadow-punch transition"
      onClick={() => {
        resetGame();
        router.push("/play");
      }}
    >
      PLAY
      </button>
      <button
        className="button-secondary px-6 py-3 rounded-full text-sm font-semibold"
        onClick={() => {
          resetGame();
          router.push("/host");
        }}
      >
        Host Session
      </button>
      <button
        className="button-secondary px-6 py-3 rounded-full text-sm font-semibold"
        onClick={() => {
          resetGame();
          router.push("/join");
        }}
      >
        Join Session
      </button>
    </div>
  );
}
