import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";

import { formatCurrency } from "@/utils/calculations";

interface SummaryCardsProps {
  income: number;
  expenses: number;
  balance: number;
}

const cards = [
  {
    key: "income",
    label: "Total Income",
    icon: TrendingUp,
    bgClass: "bg-income-light",
    textClass: "text-income",
  },
  {
    key: "expenses",
    label: "Total Expenses",
    icon: TrendingDown,
    bgClass: "bg-expense-light",
    textClass: "text-expense",
  },
  {
    key: "balance",
    label: "Remaining Balance",
    icon: Wallet,
    bgClass: "bg-balance-light",
    textClass: "text-balance",
  },
] as const;

export default function SummaryCards({
  income,
  expenses,
  balance,
}: SummaryCardsProps) {
  const values = { income, expenses, balance };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="finance-card flex items-center gap-4"
          >
            <div className={`${card.bgClass} rounded-xl p-3`}>
              <Icon className={card.textClass} size={22} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">
                {card.label}
              </p>
              <p
                className={`text-2xl font-display font-bold ${card.textClass}`}
              >
                {formatCurrency(values[card.key])}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
