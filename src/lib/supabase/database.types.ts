export type TransactionRow = {
  created_at: string;
  txn_time: string;
  amount: number;
  type: "expense" | "income";
  counterparty: string | null;
  utr: string | null;
  balance_after: number | null;
  category: string | null;
  needs_review: boolean;
  gmail_message_id: string;
  raw_text: string | null;
};

export type Database = {
  public: {
    Tables: {
      transactions: {
        Row: TransactionRow;
        Insert: Pick<
          TransactionRow,
          "created_at" | "txn_time" | "amount" | "type" | "needs_review" | "gmail_message_id"
        > &
          Partial<TransactionRow>;
        Update: Partial<TransactionRow>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
