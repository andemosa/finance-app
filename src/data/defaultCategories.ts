import {
  Utensils,
  Car,
  Receipt,
  ShoppingBag,
  MoreHorizontal,
  type LucideIcon,
} from "lucide-react";

export type CategoryId = "food" | "transport" | "bills" | "shopping" | "other";

export interface Category {
  id: CategoryId;
  label: string;
  icon: LucideIcon;
  color: string; // tailwind class
  chartColor: string; // hex for recharts
  budget: number;
}

export const defaultCategories: Category[] = [
  {
    id: "food",
    label: "Food",
    icon: Utensils,
    color: "bg-cat-food",
    chartColor: "#e88032",
    budget: 50000,
  },
  {
    id: "transport",
    label: "Transport",
    icon: Car,
    color: "bg-cat-transport",
    chartColor: "#4a6cf7",
    budget: 30000,
  },
  {
    id: "bills",
    label: "Bills",
    icon: Receipt,
    color: "bg-cat-bills",
    chartColor: "#8b5cf6",
    budget: 20000,
  },
  {
    id: "shopping",
    label: "Shopping",
    icon: ShoppingBag,
    color: "bg-cat-shopping",
    chartColor: "#e5487a",
    budget: 5000,
  },
  {
    id: "other",
    label: "Other",
    icon: MoreHorizontal,
    color: "bg-cat-other",
    chartColor: "#14a8a0",
    budget: 2000,
  },
];

export interface Transaction {
  id: string;
  amount: number;
  category: CategoryId | null;
  description: string;
  date: string;
  type: "income" | "expense";
}
