"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import type { TransactionRow } from "@/lib/supabase/database.types";
import { CATEGORIES, type Category, type Transaction } from "@/lib/types";

const DEFAULT_TARGET_DATE = "2026-12-31";
const TARGET_DATE_STORAGE_KEY = "finvise-target-date-v1";
let targetDateStorageError: string | null = null;
const targetDateListeners = new Set<() => void>();

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "An unexpected error occurred.";
}

function normalizeCategory(value: string | null): Category | null {
  const normalized = value?.trim().toLowerCase().replace(/\s+/g, " ");
  if (!normalized) return null;
  return CATEGORIES.find((category) => category === normalized) ?? null;
}

function getLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function mapTransaction(row: TransactionRow): Transaction {
  const timestamp = new Date(row.txn_time);
  if (Number.isNaN(timestamp.getTime())) {
    throw new Error(`Invalid transaction time for ${row.gmail_message_id}.`);
  }

  const amount = Number(row.amount);
  if (!Number.isFinite(amount)) {
    throw new Error(`Invalid transaction amount for ${row.gmail_message_id}.`);
  }

  const balanceAfter =
    row.balance_after === null ? null : Number(row.balance_after);
  if (balanceAfter !== null && !Number.isFinite(balanceAfter)) {
    throw new Error(`Invalid balance for ${row.gmail_message_id}.`);
  }

  const category = normalizeCategory(row.category);

  const common = {
    id: row.gmail_message_id,
    txnTime: row.txn_time,
    date: getLocalDate(timestamp),
    time: new Intl.DateTimeFormat("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(timestamp),
    name: row.counterparty?.trim() || "Transaction",
    amount: Math.abs(amount),
    balanceAfter,
  };

  if (row.type === "income") {
    return { ...common, name: row.counterparty?.trim() || "Money received", type: "income" };
  }

  return { ...common, type: "expense", category };
}

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00`);
  return !Number.isNaN(date.getTime()) && getLocalDate(date) === value;
}

function getTargetDateSnapshot(): string {
  try {
    const savedDate = window.localStorage.getItem(TARGET_DATE_STORAGE_KEY);
    return savedDate && isValidDate(savedDate) ? savedDate : DEFAULT_TARGET_DATE;
  } catch (storageError) {
    targetDateStorageError = `Could not read the saved window date: ${getErrorMessage(storageError)}`;
    return DEFAULT_TARGET_DATE;
  }
}

function getTargetDateErrorSnapshot(): string | null {
  return targetDateStorageError;
}

function getServerTargetDateSnapshot(): string {
  return DEFAULT_TARGET_DATE;
}

function getServerTargetDateErrorSnapshot(): null {
  return null;
}

function subscribeToTargetDate(listener: () => void): () => void {
  targetDateListeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === TARGET_DATE_STORAGE_KEY) listener();
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    targetDateListeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

interface FinviseContextValue {
  transactions: Transaction[];
  totalSpent: number;
  totalFunds: number | null;
  currentBalance: number | null;
  targetDate: string;
  lastUpdated: string | null;
  isLoading: boolean;
  error: string | null;
  setTargetDate: (date: string) => void;
  refreshTransactions: () => Promise<void>;
  updateCategory: (id: string, category: Category | null) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
}

const FinviseContext = createContext<FinviseContextValue | null>(null);

export function FinviseProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const targetDate = useSyncExternalStore(
    subscribeToTargetDate,
    getTargetDateSnapshot,
    getServerTargetDateSnapshot
  );
  const targetDateStorageErrorSnapshot = useSyncExternalStore(
    subscribeToTargetDate,
    getTargetDateErrorSnapshot,
    getServerTargetDateErrorSnapshot
  );
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [requestError, setRequestError] = useState<string | null>(null);
  const error = requestError ?? targetDateStorageErrorSnapshot;

  const refreshTransactions = useCallback(async () => {
    setIsLoading(true);
    setRequestError(null);

    try {
      const supabase = createSupabaseBrowserClient();
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();
      if (authError) throw authError;
      if (!user) throw new Error("Your session has expired. Please sign in again.");

      const { data, error: queryError } = await supabase
        .from("transactions")
        .select("*")
        .order("txn_time", { ascending: false })
        .order("created_at", { ascending: false });
      if (queryError) throw queryError;

      setTransactions(data.map(mapTransaction));
      setLastUpdated(new Date().toISOString());
    } catch (requestError) {
      setRequestError(getErrorMessage(requestError));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const request = window.setTimeout(() => {
      void refreshTransactions();
    }, 0);
    return () => window.clearTimeout(request);
  }, [refreshTransactions]);

  const setTargetDate = useCallback((date: string) => {
    if (!isValidDate(date)) {
      setRequestError("Choose a valid window end date.");
      return;
    }

    try {
      window.localStorage.setItem(TARGET_DATE_STORAGE_KEY, date);
      targetDateStorageError = null;
    } catch (storageError) {
      targetDateStorageError = `Could not save the window date: ${getErrorMessage(storageError)}`;
    } finally {
      targetDateListeners.forEach((listener) => listener());
    }
  }, []);

  const updateCategory = useCallback(
    async (id: string, category: Category | null) => {
      setRequestError(null);
      try {
        const supabase = createSupabaseBrowserClient();
        const { data, error: updateError } = await supabase
          .from("transactions")
          .update({ category })
          .eq("gmail_message_id", id)
          .select("gmail_message_id");
        if (updateError) throw updateError;
        if (data.length !== 1) {
          throw new Error("The transaction was not updated. Refresh and try again.");
        }
        await refreshTransactions();
      } catch (requestError) {
        setRequestError(getErrorMessage(requestError));
      }
    },
    [refreshTransactions]
  );

  const deleteTransaction = useCallback(
    async (id: string) => {
      setRequestError(null);
      try {
        const supabase = createSupabaseBrowserClient();
        const { data, error: deleteError } = await supabase
          .from("transactions")
          .delete()
          .eq("gmail_message_id", id)
          .select("gmail_message_id");
        if (deleteError) throw deleteError;
        if (data.length !== 1) {
          throw new Error("The transaction was not deleted. Refresh and try again.");
        }
        await refreshTransactions();
      } catch (requestError) {
        setRequestError(getErrorMessage(requestError));
      }
    },
    [refreshTransactions]
  );

  const totalSpent = useMemo(
    () =>
      transactions.reduce(
        (sum, transaction) =>
          sum + (transaction.type === "expense" ? transaction.amount : 0),
        0
      ),
    [transactions]
  );
  const balanceAnchor = transactions.reduce<Transaction | null>(
    (newest, transaction) => {
      if (transaction.type !== "income" || transaction.balanceAfter == null) {
        return newest;
      }

      return !newest ||
        Date.parse(transaction.txnTime) > Date.parse(newest.txnTime)
        ? transaction
        : newest;
    },
    null
  );
  const anchorTimestamp = balanceAnchor
    ? Date.parse(balanceAnchor.txnTime)
    : null;
  const balanceAdjustments =
    anchorTimestamp === null
      ? []
      : transactions.filter(
          (transaction) => {
            const transactionTimestamp = Date.parse(transaction.txnTime);
            return transaction.type === "expense"
              ? transactionTimestamp >= anchorTimestamp
              : transactionTimestamp > anchorTimestamp;
          }
        );
  const currentBalance =
    balanceAnchor?.balanceAfter == null
      ? null
      : balanceAnchor.balanceAfter +
        balanceAdjustments.reduce(
          (balance, transaction) =>
            balance +
            (transaction.type === "income"
              ? transaction.amount
              : -transaction.amount),
          0
        );
  const laterIncome = balanceAdjustments.reduce(
    (total, transaction) =>
      total + (transaction.type === "income" ? transaction.amount : 0),
    0
  );
  const totalFunds =
    balanceAnchor?.balanceAfter == null
      ? null
      : Math.max(0, balanceAnchor.balanceAfter + laterIncome);

  const value = useMemo<FinviseContextValue>(
    () => ({
      transactions,
      totalSpent,
      totalFunds,
      currentBalance,
      targetDate,
      lastUpdated,
      isLoading,
      error,
      setTargetDate,
      refreshTransactions,
      updateCategory,
      deleteTransaction,
    }),
    [
      transactions,
      totalSpent,
      totalFunds,
      currentBalance,
      targetDate,
      lastUpdated,
      isLoading,
      error,
      setTargetDate,
      refreshTransactions,
      updateCategory,
      deleteTransaction,
    ]
  );

  return (
    <FinviseContext.Provider value={value}>{children}</FinviseContext.Provider>
  );
}

export function useFinvise(): FinviseContextValue {
  const ctx = useContext(FinviseContext);
  if (!ctx) {
    throw new Error("useFinvise must be used within a FinviseProvider");
  }
  return ctx;
}
