export const CATEGORIES = [
  "meals",
  "other",
  "snacking",
  "outing",
  "personal care",
  "fun",
] as const;

export type Category = (typeof CATEGORIES)[number];
export type TransactionCategory = Category | null;

export const CATEGORY_LABEL: Record<Category, string> = {
  meals: "Meals",
  other: "Other",
  snacking: "Snacking",
  outing: "Outing",
  "personal care": "Personal care",
  fun: "Fun",
};

interface TransactionBase {
  id: string;
  txnTime: string;
  date: string; // YYYY-MM-DD
  time?: string;
  name: string;
  amount: number;
  balanceAfter?: number | null;
}

export interface ExpenseTransaction extends TransactionBase {
  type: "expense";
  category: TransactionCategory;
}

export interface IncomeTransaction extends TransactionBase {
  type: "income";
  category?: never;
}

export type Transaction = ExpenseTransaction | IncomeTransaction;

export interface CategoryMeta {
  symbol: string;
}

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  snacking: {
    symbol: "SN",
  },
  meals: {
    symbol: "ME",
  },
  outing: {
    symbol: "GO",
  },
  "personal care": {
    symbol: "PC",
  },
  other: {
    symbol: "OT",
  },
  fun: {
    symbol: "FX",
  },
};
