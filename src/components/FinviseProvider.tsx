"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import {
  DEFAULT_TARGET_DATE,
  INITIAL_LAST_UPDATED,
  INITIAL_TRANSACTIONS,
  STARTING_BALANCE,
} from "@/lib/mockData";
import type { Category, Transaction } from "@/lib/types";

const STORAGE_KEY = "finvise-demo-state-v1";

interface PersistedState {
  transactions: Transaction[];
  targetDate: string;
  lastUpdated: string;
}

const DEFAULT_STATE: PersistedState = {
  transactions: INITIAL_TRANSACTIONS,
  targetDate: DEFAULT_TARGET_DATE,
  lastUpdated: INITIAL_LAST_UPDATED,
};

let memoryState: PersistedState | null = null;
const listeners = new Set<() => void>();

function readClientState(): PersistedState {
  if (memoryState) return memoryState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      memoryState = {
        transactions: Array.isArray(parsed.transactions)
          ? parsed.transactions
          : INITIAL_TRANSACTIONS,
        targetDate:
          typeof parsed.targetDate === "string" && parsed.targetDate
            ? parsed.targetDate
            : DEFAULT_TARGET_DATE,
        lastUpdated:
          typeof parsed.lastUpdated === "string" && parsed.lastUpdated
            ? parsed.lastUpdated
            : INITIAL_LAST_UPDATED,
      };
      return memoryState;
    }
  } catch {
    // Ignore storage errors and fall back to defaults
  }
  memoryState = DEFAULT_STATE;
  return memoryState;
}

function updateStore(updater: (prev: PersistedState) => PersistedState) {
  const next = updater(readClientState());
  memoryState = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      memoryState = null;
      listener();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerSnapshot(): PersistedState {
  return DEFAULT_STATE;
}

interface FinviseContextValue {
  startingBalance: number;
  transactions: Transaction[];
  totalSpent: number;
  currentBalance: number;
  targetDate: string;
  lastUpdated: string;
  setTargetDate: (date: string) => void;
  updateCategory: (id: string, category: Category) => void;
  deleteTransaction: (id: string) => void;
  resetDemoData: () => void;
}

const FinviseContext = createContext<FinviseContextValue | null>(null);

export function FinviseProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(
    subscribe,
    readClientState,
    getServerSnapshot
  );

  const setTargetDate = useCallback((date: string) => {
    if (!date) return;
    updateStore((prev) => ({
      ...prev,
      targetDate: date,
      lastUpdated: new Date().toISOString(),
    }));
  }, []);

  const updateCategory = useCallback((id: string, category: Category) => {
    updateStore((prev) => ({
      ...prev,
      transactions: prev.transactions.map((tx) =>
        tx.id === id && tx.type !== "income" ? { ...tx, category } : tx
      ),
      lastUpdated: new Date().toISOString(),
    }));
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    updateStore((prev) => ({
      ...prev,
      transactions: prev.transactions.filter((tx) => tx.id !== id),
      lastUpdated: new Date().toISOString(),
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    updateStore(() => ({
      transactions: INITIAL_TRANSACTIONS,
      targetDate: DEFAULT_TARGET_DATE,
      lastUpdated: new Date().toISOString(),
    }));
  }, []);

  const totalSpent = useMemo(
    () =>
      state.transactions.reduce(
        (sum, tx) => sum + (tx.type === "income" ? 0 : tx.amount),
        0
      ),
    [state.transactions]
  );

  const currentBalance = state.transactions.reduce(
    (balance, tx) =>
      balance + (tx.type === "income" ? tx.amount : -tx.amount),
    STARTING_BALANCE
  );

  const value = useMemo<FinviseContextValue>(
    () => ({
      startingBalance: STARTING_BALANCE,
      transactions: state.transactions,
      totalSpent,
      currentBalance,
      targetDate: state.targetDate,
      lastUpdated: state.lastUpdated,
      setTargetDate,
      updateCategory,
      deleteTransaction,
      resetDemoData,
    }),
    [
      state.transactions,
      state.targetDate,
      state.lastUpdated,
      totalSpent,
      currentBalance,
      setTargetDate,
      updateCategory,
      deleteTransaction,
      resetDemoData,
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
