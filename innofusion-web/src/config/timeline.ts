export type Milestone = {
  id: string;
  name: string;
  date: string | null;
  description: string;
  icon: string | null;
};
export const milestones: Milestone[] = Array.from({ length: 5 }, (_, i) => ({
  id: "stage-" + (i + 1),
  name: "Milestone " + String(i + 1).padStart(2, "0"),
  date: null,
  description: "Details forthcoming",
  icon: i % 2 === 0 ? "/assets/art/time" + i / 2 + ".webp" : null,
}));
export const activeId: string | null = null;
export function activeIndex(items: Milestone[], id: string | null) {
  return items.findIndex((item) => item.id === id);
}
export function lineFraction(progress: number, index: number, count: number) {
  return index < 0 || index >= count
    ? 0
    : (Math.min(1, Math.max(0, progress)) * (index + 0.5)) / count;
}
