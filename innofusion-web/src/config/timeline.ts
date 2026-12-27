export type Milestone = {
  id: string;
  name: string;
  date: string | null;
  description: string;
  icon: string | null;
};
// Add confirmed milestones here in display order. Empty shows the observatory.
export const milestones: Milestone[] = [];
export const activeId: string | null = null;
export function activeIndex(items: Milestone[], id: string | null) {
  return items.findIndex((item) => item.id === id);
}
export function lineFraction(progress: number, index: number, count: number) {
  return index < 0 || index >= count
    ? 0
    : (Math.min(1, Math.max(0, progress)) * (index + 0.5)) / count;
}
