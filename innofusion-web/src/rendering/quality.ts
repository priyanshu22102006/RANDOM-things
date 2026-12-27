export function quality() {
  const device = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  const light =
    !!device.connection?.saveData ||
    /2g/.test(device.connection?.effectiveType ?? "");
  const limited =
    light ||
    (device.deviceMemory ?? 8) <= 4 ||
    (device.hardwareConcurrency || 8) <= 4;
  const compact = limited || innerWidth < 760;
  const tier =
    light ||
    (device.deviceMemory ?? 8) <= 2 ||
    (device.hardwareConcurrency || 8) <= 2
      ? "low"
      : compact
        ? "balanced"
        : "high";
  return { light, limited, compact, tier };
}
