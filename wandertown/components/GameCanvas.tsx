"use client"

import { useEffect } from "react"
import { initGame } from "@/app/game/Game"

export default function GameCanvas() {
  useEffect(() => {
    initGame()
  }, [])

  return <div id="game-container" />
}
