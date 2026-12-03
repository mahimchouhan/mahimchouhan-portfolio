export type Insight = { k: "bars" | "cols"; t: string; n: string; i: [string, number][]; pct?: boolean };
export type Item =
  | { type: "group"; title: string; desc: string; extra: boolean }
  | { type: "shot"; file: string; title: string; caption: string; cls: string[]; extra: boolean; w: number; h: number };
export type Project = {
  id: string; name: string; tag: string; brief: string; role: string; tools: string; work: string[];
  figs: { v: string; k: string }[]; figcap: string; freelance: boolean; loose: boolean;
  insights: Insight[];
  keywords: { title: string; note: string; groups: { name: string; items: string[] }[] } | null;
  shots: Item[]; hiddenCount: number;
};
