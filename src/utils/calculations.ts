import type { Transaction, CategoryId } from "@/data/defaultCategories";

export function totalIncome(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);
}

export function totalExpenses(transactions: Transaction[]): number {
  return transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);
}

export function balance(transactions: Transaction[]): number {
  return totalIncome(transactions) - totalExpenses(transactions);
}

export function expensesByCategory(
  transactions: Transaction[],
): Record<CategoryId, number> {
  const result: Partial<Record<CategoryId, number>> = {};

  transactions
    .filter((t) => t.type === "expense" && t.category !== null)
    .forEach((t) => {
      const category = t.category as CategoryId;
      result[category] = (result[category] || 0) + t.amount;
    });

  return result as Record<CategoryId, number>;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function budgetPercentage(spent: number, budget: number): number {
  if (budget <= 0) return 0;
  return Math.min((spent / budget) * 100, 100);
}

export function budgetStatus(
  spent: number,
  budget: number,
): "safe" | "warn" | "danger" {
  const pct = (spent / budget) * 100;
  if (pct >= 100) return "danger";
  if (pct >= 75) return "warn";
  return "safe";
}
