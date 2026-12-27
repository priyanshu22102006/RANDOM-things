export type HeroSize = "portrait" | "hd" | "uhd";
const root = "/assets/hero/arrival/";

// Keep the moving shot within the browser's hardware decoder budget.
// The matching still and depth planes retain their own resolution.
export async function entranceSource(size: HeroSize, limited: boolean) {
  if (size === "portrait") return root + "portrait/rise.mp4";
  if (!limited && size !== "hd" && navigator.mediaCapabilities) {
    const width = 3840;
    const info = await navigator.mediaCapabilities
      .decodingInfo({
        type: "file",
        video: {
          contentType: 'video/mp4; codecs="avc1.640033"',
          width,
          height: (width * 9) / 16,
          bitrate: 21000000,
          framerate: 24,
        },
      })
      .catch(() => null);
    if (info?.supported && info.smooth && info.powerEfficient)
      return root + "uhd/rise.mp4";
  }
  return root + "hd/rise.mp4";
}

export function heroSize(
  width: number,
  height: number,
  dpr: number,
  phone: boolean,
  limited = false,
): HeroSize {
  if (phone) return "portrait";
  const pixels = Math.max(width, (height * 16) / 9) * dpr;
  return !limited && pixels > 2050 ? "uhd" : "hd";
}

export function heroFrame(id: string, size: HeroSize = "hd") {
  return root + size + "/" + id + ".jpg?sr=1";
}

export function heroLayer(name: string, size: HeroSize = "hd") {
  return root + size + "/" + name + ".webp?sr=1";
}
