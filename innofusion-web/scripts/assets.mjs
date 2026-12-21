import sharp from "sharp";
import { copyFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
const root = "public/assets/",
  hero = root + "hero/";
const art = {
  sky: "NightSkySuppliedReference",
  roller: "LeftWoodenRollerAndCurledPaper",
  map: "AgedParchmentRaggedEdgesAndCentralFold",
  spellbook: "AncientSpellbookLeatherAndGold",
  quill: "FloatingGoldenQuill",
  footer: "GreatHallNocturne",
  library: "EnchantedBookMoonlitHall",
  title: "EventTitleGoldArtwork",
};
for (let i = 0; i < 6; i++) art["track" + i] = "ArtifactStudy" + (5 - i || "");
for (let i = 0; i < 3; i++) {
  art["time" + i] = "CinematicArtifact" + (i || "");
  for (const state of ["Closed", ""])
    art["chest" + i + state] = "EnchantedArtifact" + (i || "") + state;
}
for (const [name, file] of Object.entries(art)) {
  let img = sharp("originals/img" + file + ".png");
  if (name === "roller" || name === "quill") img = img.trim({ threshold: 5 });
  if (
    name.startsWith("track") ||
    name.startsWith("chest") ||
    name.startsWith("time") ||
    name === "spellbook"
  )
    img = img.resize(770);
  await img
    .webp({ quality: name === "title" ? 98 : 88 })
    .toFile(
      root +
        (name === "title" ? "typography/innofusion" : "art/" + name) +
        ".webp",
    );
}
for (const name of ["TwitterX", "Instagram", "LinkedIn", "Facebook", "Discord"])
  await copyFile(
    "originals/img" + name + "OutlineIcon.svg",
    root + "art/" + name + ".svg",
  );
await sharp("originals/hall.png")
  .webp({ quality: 88 })
  .toFile(root + "art/hall.webp");
for (const name of ["event", "university", "organizer", "sponsor"])
  await writeFile(
    root + "branding/" + name + ".svg",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 116 54"><rect x="1" y="1" width="114" height="52" rx="5" fill="#171425" stroke="#756747" stroke-dasharray="4 4"/><text x="58" y="31" text-anchor="middle" fill="#d4c9b2" font-family="sans-serif" font-size="11">${name.toUpperCase()} LOGO</text></svg>`,
  );
const slots = [],
  seen = new Map();
await mkdir(hero + "small", { recursive: true });
for (let i = 1; i <= 183; i++) {
  const id = String(i).padStart(3, "0"),
    src = "../Assets/ezgif-frame-" + id + ".jpg";
  const hash = createHash("sha256")
    .update(await sharp(src).raw().toBuffer())
    .digest("hex");
  if (!seen.has(hash)) {
    seen.set(hash, id);
    await copyFile(src, hero + id + ".jpg");
    await sharp(src)
      .extract({ left: 408, top: 0, width: 1216, height: 1080 })
      .resize(912)
      .webp({ quality: 81 })
      .toFile(hero + "small/" + id + ".webp");
  }
  slots.push(seen.get(hash));
}
console.log(slots.length, seen.size);
await writeFile("src/rendering/frames.json", JSON.stringify(slots));
