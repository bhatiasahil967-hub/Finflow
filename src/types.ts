export interface Stock {
  id: string;
  name: string;
  price: number;
  change: number;
  trend: number[];
}

export interface MutualFund {
  id: string;
  name: string;
  nav: number;
  returns: string;
  risk: "Low" | "Moderate" | "High";
}

export interface PortfolioItem {
  id: string;
  name: string;
  type: "Stock" | "Fund" | "Scheme";
  value: number;
  allocation: number;
}

export interface Goal {
  id: string;
  title: string;
  category: "Retirement" | "Home" | "Education" | "Travel" | "Other";
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  suggestedSchemes: string[];
}

export interface PFAccount {
  id: string;
  name: string;
  balance: number;
  rate: string;
  type: string;
}

export interface Commodity {
  id: string;
  name: string;
  price: number;
  unit: string;
  change: number;
}
