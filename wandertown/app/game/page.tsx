"use client"

import dynamic from "next/dynamic"

const GameCanvas = dynamic(() => import("@/components/GameCanvas"), {
  ssr: false,
  loading: () => <p className="p-4 text-sm text-neutral-500">Loading…</p>,
})

export default function GamePage() {
  return (
    <div>
      <h1>WanderTown 🌍</h1>
      <GameCanvas />
    </div>
  )
}
