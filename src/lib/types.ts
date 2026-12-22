export const CATEGORIES = [
  "Snacking",
  "Meals",
  "Outing",
  "Personal care",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];

interface TransactionBase {
  id: string;
  date: string; // YYYY-MM-DD
  time?: string;
  name: string;
  amount: number;
}

export interface ExpenseTransaction extends TransactionBase {
  type: "expense";
  category: Category;
}

export interface IncomeTransaction extends TransactionBase {
  type: "income";
  category?: never;
}

export type Transaction = ExpenseTransaction | IncomeTransaction;

export interface CategoryMeta {
  creature: string;
  pillBg: string;
  pillBorder: string;
  pillText: string;
  waterTop: string;
  waterBottom: string;
}

/**
 * Palette stays strictly within #06142E, #0E3A66, #4FD1C5, #E6F7FF,
 * reserving Coral (#FF8A7A) strictly for spending figures.
 */
export const CATEGORY_META: Record<Category, CategoryMeta> = {
  Snacking: {
    creature: "Crab",
    pillBg: "rgba(79, 209, 197, 0.14)",
    pillBorder: "rgba(79, 209, 197, 0.34)",
    pillText: "#E6F7FF",
    waterTop: "rgba(79, 209, 197, 0.56)",
    waterBottom: "rgba(14, 58, 102, 0.92)",
  },
  Meals: {
    creature: "Octopus",
    pillBg: "rgba(79, 209, 197, 0.18)",
    pillBorder: "rgba(230, 247, 255, 0.30)",
    pillText: "#E6F7FF",
    waterTop: "rgba(79, 209, 197, 0.48)",
    waterBottom: "rgba(10, 42, 78, 0.94)",
  },
  Outing: {
    creature: "Turtle",
    pillBg: "rgba(14, 58, 102, 0.55)",
    pillBorder: "rgba(79, 209, 197, 0.38)",
    pillText: "#4FD1C5",
    waterTop: "rgba(79, 209, 197, 0.62)",
    waterBottom: "rgba(14, 58, 102, 0.95)",
  },
  "Personal care": {
    creature: "Seahorse",
    pillBg: "rgba(230, 247, 255, 0.10)",
    pillBorder: "rgba(230, 247, 255, 0.28)",
    pillText: "#E6F7FF",
    waterTop: "rgba(230, 247, 255, 0.34)",
    waterBottom: "rgba(14, 58, 102, 0.90)",
  },
  Other: {
    creature: "Shell",
    pillBg: "rgba(14, 58, 102, 0.48)",
    pillBorder: "rgba(230, 247, 255, 0.22)",
    pillText: "#E6F7FF",
    waterTop: "rgba(79, 209, 197, 0.30)",
    waterBottom: "rgba(6, 20, 46, 0.95)",
  },
};
