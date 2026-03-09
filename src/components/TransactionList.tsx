import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Pencil, ArrowDownLeft } from "lucide-react";
import { format, isToday, isYesterday } from "date-fns";

import type { Transaction, Category } from "@/data/defaultCategories";
import { formatCurrency } from "@/utils/calculations";

interface TransactionListProps {
  transactions: Transaction[];
  categories: Category[];
  onDelete: (id: string) => void;
  onEdit?: (tx: Transaction) => void;
}

function formatDateHeader(dateStr: string): string {
  const date = new Date(dateStr);
  if (isToday(date)) return "Today";
  if (isYesterday(date)) return "Yesterday";
  return format(date, "EEEE, MMM d, yyyy");
}

function groupByDate(
  transactions: Transaction[],
): { date: string; transactions: Transaction[] }[] {
  const sorted = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  const groups: { date: string; transactions: Transaction[] }[] = [];

  sorted.forEach((t) => {
    const dateKey = format(new Date(t.date), "yyyy-MM-dd");
    const existing = groups.find((g) => g.date === dateKey);
    if (existing) {
      existing.transactions.push(t);
    } else {
      groups.push({ date: dateKey, transactions: [t] });
    }
  });

  return groups;
}
export default function TransactionList({
  transactions,
  categories,
  onDelete,
  onEdit,
}: TransactionListProps) {
  const catMap = Object.fromEntries(categories.map((c) => [c.id, c]));
  
  const groups = groupByDate(transactions);

  if (transactions.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="finance-card flex flex-col items-center justify-center py-12"
      >
        <p className="text-muted-foreground text-sm text-center leading-relaxed">
          No transactions yet.
          <br />
          Add your first expense to start tracking your finances.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="finance-card"
    >
      <h3 className="font-display font-semibold text-lg mb-4">
        Recent Transactions
      </h3>
      <div className="max-h-[480px] overflow-y-auto space-y-4 pr-1">
        {groups.map((group) => (
          <div key={group.date}>
            <div className="sticky top-0 bg-card z-10 pb-1 pt-1">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                {formatDateHeader(group.date)}
              </p>
              <div className="h-px bg-border mt-1.5" />
            </div>
            <AnimatePresence>
              {group.transactions.map((t) => {
                const cat = t.category ? catMap[t.category] : null;
                const Icon = t.type === "income" ? ArrowDownLeft : cat?.icon;

                return (
                  <motion.div
                    key={t.id}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10, height: 0 }}
                    className="flex items-center justify-between py-3 px-2 rounded-xl hover:bg-secondary/60 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      {Icon && (
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center"
                          style={{
                            backgroundColor:
                              t.type === "income"
                                ? "hsl(var(--income) / 0.15)"
                                : cat?.chartColor + "18",
                          }}
                        >
                          <Icon
                            size={16}
                            style={{
                              color:
                                t.type === "income"
                                  ? "hsl(var(--income))"
                                  : cat?.chartColor,
                            }}
                          />
                        </div>
                      )}

                      <div>
                        <p className="text-sm font-medium leading-tight">
                          {t.description}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {t.type === "income" ? "Income" : cat?.label} ·{" "}
                          {format(new Date(t.date), "h:mm a")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm font-semibold ${
                          t.type === "income" ? "text-income" : "text-expense"
                        }`}
                      >
                        {t.type === "income" ? "+" : "-"}
                        {formatCurrency(t.amount)}
                      </span>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {onEdit && (
                          <button
                            onClick={() => onEdit(t)}
                            className="p-1 rounded-md hover:bg-primary/10"
                          >
                            <Pencil size={14} className="text-primary" />
                          </button>
                        )}
                        <button
                          onClick={() => onDelete(t.id)}
                          className="p-1 rounded-md hover:bg-destructive/10"
                        >
                          <Trash2 size={14} className="text-destructive" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
