import * as Phaser from "phaser"
import config from "./config"

let game: Phaser.Game | null = null

export function initGame() {
  if (!game) {
    game = new Phaser.Game(config)
  }
}
