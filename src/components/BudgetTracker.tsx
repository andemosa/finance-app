import { motion } from "framer-motion";

import type { Category, CategoryId } from "@/data/defaultCategories";
import {
  formatCurrency,
  budgetPercentage,
  budgetStatus,
} from "@/utils/calculations";

interface BudgetTrackerProps {
  categories: Category[];
  expenses: Record<CategoryId, number>;
  onEditBudgets: () => void;
}

const barColors = {
  safe: "bg-budget-safe",
  warn: "bg-budget-warn",
  danger: "bg-budget-danger",
};

export default function BudgetTracker({
  categories,
  expenses,
  onEditBudgets,
}: BudgetTrackerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="finance-card"
    >
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display font-semibold text-lg">
          Budget Tracker
        </h3>

        <button
          onClick={onEditBudgets}
          className="text-xs font-medium text-primary hover:underline"
        >
          Edit Budgets
        </button>
      </div>

      <div className="space-y-4">
        {categories.map((cat, i) => {
          const spent = expenses[cat.id] || 0;
          const rawPct = budgetPercentage(spent, cat.budget);
          const pct = Math.min(100, rawPct); // prevent overflow
          const status = budgetStatus(spent, cat.budget);
          const Icon = cat.icon;

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * i }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <Icon size={15} className="text-muted-foreground" />
                  <span className="text-sm font-medium">
                    {cat.label}
                  </span>
                </div>

                <span className="text-xs text-muted-foreground">
                  {formatCurrency(spent)} / {formatCurrency(cat.budget)}
                </span>
              </div>

              <div className="w-full bg-secondary rounded-full h-2.5">
                <motion.div
                  className={`budget-bar ${barColors[status]}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{
                    duration: 0.8,
                    ease: "easeOut",
                    delay: 0.1 * i,
                  }}
                />
              </div>

              {status === "danger" && (
                <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                  ⚠ Over budget by&nbsp;
                  {formatCurrency(spent - cat.budget)}
                </p>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
