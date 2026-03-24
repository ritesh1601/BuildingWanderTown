/**
 * Tiled tilesets in map.json embed an `image` path. Phaser needs those textures under `public/`.
 * Copy each PNG from your Tiled project into `public/assets/tiles/` using these filenames
 * (they match the basename of your originals; `Untitled...` keeps spaces, URL-encoded when loaded).
 */
export const TILESET_ASSET_BASE = "/assets/tiles"

/** Phaser load key must match Tiled tileset `name` for addTilesetImage(name, key). */
export const TILED_TILESETS = [
  { name: "Cyberpunk_City_Tiles_Fences", file: "Cyberpunk_City_Tiles_Fences.png" },
  { name: "1", file: "TileSet_V2.png" },
  { name: "2", file: "Untitled 07-02-2025 08-41-10.png" },
  { name: "River", file: "River.png" },
  { name: "House", file: "House.png" },
  { name: "tileset_town_multi_v002", file: "tileset_town_multi_v002.png" },
  { name: "field_tileset", file: "field_tileset.png" },
  { name: "bench-backless-wood", file: "bench-backless-wood.png" },
  { name: "roguelikeChar_transparent", file: "roguelikeChar_transparent.png" },
] as const

export function tileUrl(file: string) {
  return encodeURI(`${TILESET_ASSET_BASE}/${file}`)
}
