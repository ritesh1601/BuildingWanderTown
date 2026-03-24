"use client"

import dynamic from "next/dynamic"

const GameCanvas = dynamic(() => import("@/components/GameCanvas"), {
  ssr: false,
  loading: () => <div className="flex h-full w-full items-center justify-center text-sm text-neutral-500">Loading game…</div>,
})

export default function WorldGame() {
  return <GameCanvas />
}
