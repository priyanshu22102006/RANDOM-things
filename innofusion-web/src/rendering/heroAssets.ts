// Set to false to restore the original sequence, poster and foreground together.
const enhanced = true;
const root = "/assets/hero/";

export function heroFrame(id: string, small = false) {
  const directory = enhanced ? "frames-v2/" : "";
  const extension = small ? ".webp" : ".jpg";
  return root + directory + (small ? "small/" : "") + id + extension;
}

export function heroLayer(name: string, small = false) {
  const directory = enhanced && name === "castle" ? "frames-v2/" : "";
  return root + directory + (small ? "small/" : "") + name + ".webp";
}
