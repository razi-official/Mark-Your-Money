"use client";

import { useRouter } from "next/navigation";
import { useGameStore } from "../lib/gameStore";

export default function MainMenuClient() {
  const router = useRouter();
  const resetGame = useGameStore((state) => state.resetGame);

  return (
    <button
      className="button-primary font-display text-2xl tracking-[0.18em] px-10 py-4 rounded-full shadow-punch transition"
      onClick={() => {
        resetGame();
        router.push("/play");
      }}
    >
      PLAY
    </button>
  );
}
