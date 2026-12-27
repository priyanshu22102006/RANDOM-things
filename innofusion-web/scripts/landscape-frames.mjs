// Run after restore-landscape.py from innofusion-web. All sizes use the same crop and
// timing as the original scroll player, including repeated logical frames.
import { mkdirSync, readFileSync, renameSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const ids = [...new Set(JSON.parse(readFileSync("src/rendering/frames.json")))];
const map = readFileSync("docs/hero/matches.csv", "utf8")
  .trim()
  .split("\n")
  .slice(1);
if (
  map.some((row) => {
    const [, id, source] = row.split(",");
    return ids.indexOf(id) + 16 !== Number(source);
  })
)
  throw Error("Source timing changed");

const master = "exports/InnoFusion-Landscape-8K-SR.mp4";
const out = "public/assets/hero/landscape";
const outputs = [
  ["hd", "scale=1920:1080:flags=lanczos+accurate_rnd"],
  [
    "portrait",
    "crop=4864:4320:1632:0,scale=1520:1350:flags=lanczos+accurate_rnd",
  ],
  ["uhd", "scale=3840:2160:flags=lanczos+accurate_rnd"],
  ["8k", "scale=iw:ih"],
];
const args = [
  "-hide_banner",
  "-loglevel",
  "error",
  "-y",
  "-threads",
  "4",
  "-i",
  master,
];
for (const [dir, filter] of outputs) {
  mkdirSync(join(out, dir), { recursive: true });
  args.push(
    "-an",
    "-vf",
    "trim=start_frame=15:end_frame=164," +
      filter +
      ":in_color_matrix=bt709:out_color_matrix=bt601,format=yuvj444p",
    "-fps_mode",
    "passthrough",
    "-q:v",
    "2",
    "-threads",
    "2",
    "-huffman",
    "optimal",
    join(out, dir, "source-%03d.jpg"),
  );
}
const proc = spawnSync("ffmpeg", args, { stdio: "inherit" });
if (proc.status !== 0) throw Error("Frame extraction failed");
for (const [dir] of outputs) {
  ids.forEach((id, i) =>
    renameSync(
      join(out, dir, "source-" + String(i + 1).padStart(3, "0") + ".jpg"),
      join(out, dir, id + ".jpg"),
    ),
  );
}
