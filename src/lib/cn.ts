export const cn = (...v: (string | false | null | undefined)[]) => v.filter(Boolean).join(" ");
export const ease = [0.16, 1, 0.3, 1] as const;
