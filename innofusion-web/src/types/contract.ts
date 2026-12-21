export type Remote<T> =
  | { state: "idle" | "loading" }
  | { state: "error"; message: string }
  | { state: "ready"; value: T };
export type Registration<T extends object> = { fields: T };
export interface EventUpdate {
  date?: string;
  milestones?: { id: string; date: string | null }[];
}
export type Validator<T> = (raw: unknown) => T;
