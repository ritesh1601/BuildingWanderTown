import * as Phaser from "phaser"
import { TILED_TILESETS, tileUrl } from "@/components/game/tileset-manifest"

const PRIMARY_LAYER = "Inner Grass"

export default class MainScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite

  constructor() {
    super("MainScene")
  }

  preload() {
    this.load.tilemapTiledJSON("map", "/assets/map.json")
    for (const { name, file } of TILED_TILESETS) {
      this.load.image(name, tileUrl(file))
    }
    this.load.spritesheet("player", "/assets/player.png", {
      frameWidth: 32,
      frameHeight: 32,
    })
  }

  create() {
    const map = this.make.tilemap({ key: "map" })

    const tilesets = map.tilesets
      .map((ts) => map.addTilesetImage(ts.name, ts.name))
      .filter((t): t is NonNullable<typeof t> => t !== null)

    if (tilesets.length === 0) {
      console.error("No tilesets — add PNGs under /public/assets/tiles/")
      return
    }

    const layer =
      map.createLayer(PRIMARY_LAYER, tilesets, 0, 0) ?? map.createLayer(0, tilesets, 0, 0)

    if (!layer) {
      console.error("Could not create layer", PRIMARY_LAYER)
      return
    }

    layer.setCollisionByProperty({ collides: true })

    this.player = this.physics.add.sprite(320, 320, "player")
    this.player.setCollideWorldBounds(true)
    this.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels)
    this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels)
    this.cameras.main.startFollow(this.player)

    this.physics.add.collider(this.player, layer)
  }

  update() {
    const cursors = this.input.keyboard?.createCursorKeys()
    if (!cursors) return

    this.player.setVelocity(0)
    if (cursors.left?.isDown) this.player.setVelocityX(-160)
    if (cursors.right?.isDown) this.player.setVelocityX(160)
    if (cursors.up?.isDown) this.player.setVelocityY(-160)
    if (cursors.down?.isDown) this.player.setVelocityY(160)
  }
}
