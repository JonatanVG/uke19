declare global {
  type Fella = {
    id: number;
    name: string;
  };

  type RankingHistoryRow = {
    id: number;
    ranked_at: string;
    entries: { position: number; name: string }[];
  };
}

export {};