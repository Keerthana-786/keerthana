export type KycProfile = {
  name: string;
  govId: string;
  verifiedAt: string; // ISO timestamp
};

export type Loan = {
  id: string;
  amount: number; // in base currency USD
  interest: number; // APR percentage
  durationMonths: number;
  createdAt: string; // ISO timestamp
  status: "active" | "repaid" | "pending";
};

export type Transaction = {
  id: string;
  type: "lend" | "repay" | "reward";
  amount: number;
  currency: "USD" | "EUR" | "INR";
  at: string; // ISO timestamp
  description: string;
};

export type LeaderboardEntry = {
  user: string;
  amount: number; // total lent
};

export type Store = {
  kyc?: KycProfile;
  loans: Loan[];
  transactions: Transaction[];
  leaderboard: LeaderboardEntry[];
  creditScore: number; // 300 - 850
};

const STORAGE_KEY = "savvychit_store";

function getDefaultStore(): Store {
  const now = new Date();
  const daysAgo = (n: number) => new Date(now.getTime() - n * 86400000);
  return {
    loans: [],
    transactions: [
      {
        id: cryptoRandomId(),
        type: "lend",
        amount: 250,
        currency: "USD",
        at: daysAgo(7).toISOString(),
        description: "Lent to borrower #A12",
      },
      {
        id: cryptoRandomId(),
        type: "reward",
        amount: 5,
        currency: "USD",
        at: daysAgo(5).toISOString(),
        description: "Referral bonus",
      },
      {
        id: cryptoRandomId(),
        type: "repay",
        amount: 30,
        currency: "USD",
        at: daysAgo(2).toISOString(),
        description: "Partial repayment from #A12",
      },
    ],
    leaderboard: [
      { user: "Ava", amount: 3200 },
      { user: "Noah", amount: 2750 },
      { user: "Maya", amount: 2280 },
      { user: "Leo", amount: 1950 },
      { user: "Zoe", amount: 1640 },
    ],
    creditScore: 712,
  };
}

export function loadStore(): Store {
  if (typeof window === "undefined") return getDefaultStore();
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return getAndPersistDefault();
  try {
    const parsed = JSON.parse(raw) as Store;
    return parsed;
  } catch {
    return getAndPersistDefault();
  }
}

function getAndPersistDefault(): Store {
  const def = getDefaultStore();
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(def));
  }
  return def;
}

export function saveStore(store: Store) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function seedIfEmpty() {
  if (typeof window === "undefined") return;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    saveStore(getDefaultStore());
  }
}

export function addKyc(name: string, govId: string): KycProfile {
  const store = loadStore();
  const profile: KycProfile = {
    name,
    govId,
    verifiedAt: new Date().toISOString(),
  };
  const next: Store = { ...store, kyc: profile };
  saveStore(next);
  return profile;
}

export function createLoan(amount: number, interest: number, durationMonths: number): Loan {
  const store = loadStore();
  const loan: Loan = {
    id: cryptoRandomId(),
    amount,
    interest,
    durationMonths,
    createdAt: new Date().toISOString(),
    status: "active",
  };
  const tx: Transaction = {
    id: cryptoRandomId(),
    type: "lend",
    amount,
    currency: "USD",
    at: new Date().toISOString(),
    description: `Lent ${amount.toFixed(2)} USD at ${interest}% for ${durationMonths}m`,
  };
  const next: Store = {
    ...store,
    loans: [loan, ...store.loans],
    transactions: [tx, ...store.transactions],
  };
  saveStore(next);
  return loan;
}

export function getCreditScore(): number {
  return loadStore().creditScore;
}

function cryptoRandomId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return (crypto as Crypto).randomUUID();
  }
  return Math.random().toString(36).slice(2);
}
