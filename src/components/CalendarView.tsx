import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowDownLeft, ChevronLeft, ChevronRight } from "lucide-react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  isSameMonth,
  isSameDay,
  isToday,
} from "date-fns";

import { Button } from "@/components/ui/button";

import type { Transaction, Category } from "@/data/defaultCategories";
import { formatCurrency } from "@/utils/calculations";

interface CalendarViewProps {
  transactions: Transaction[];
  categories: Category[];
  onDayClick?: (date: Date) => void;
}
export default function CalendarView({
  transactions,
  categories,
  onDayClick,
}: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const catMap = Object.fromEntries(categories.map((c) => [c.id, c]));

  // Group transactions by date key
  const txByDate = useMemo(() => {
    const map: Record<string, Transaction[]> = {};
    transactions.forEach((t) => {
      const key = format(new Date(t.date), "yyyy-MM-dd");
      if (!map[key]) map[key] = [];
      map[key].push(t);
    });
    return map;
  }, [transactions]);

  // Build calendar grid
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
  const days: Date[] = [];
  let day = calStart;
  while (day <= calEnd) {
    days.push(day);
    day = addDays(day, 1);
  }
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const handleDayClick = (d: Date) => {
    setSelectedDate(d);
    onDayClick?.(d);
  };

  // Compute daily totals
  const getDayData = (d: Date) => {
    const key = format(d, "yyyy-MM-dd");
    const dayTxs = txByDate[key] || [];
    const income = dayTxs
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);
    const expense = dayTxs
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);
    return { income, expense, transactions: dayTxs };
  };

  // Monthly totals
  const monthlyTxs = transactions.filter((t) =>
    isSameMonth(new Date(t.date), currentMonth),
  );
  const monthIncome = monthlyTxs
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);
  const monthExpense = monthlyTxs
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);

  // Selected day transactions
  const selectedDayData = selectedDate ? getDayData(selectedDate) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="finance-card"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-lg">Calendar</h3>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          >
            <ChevronLeft size={16} />
          </Button>
          <span className="font-display font-semibold text-sm min-w-[100px] text-center">
            {format(currentMonth, "MMMM yyyy")}
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          >
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>
      <div className="flex flex-wrap gap-4 mb-4 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="text-muted-foreground">Income:</span>
          <span className="font-semibold text-income">
            {formatCurrency(monthIncome)}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-muted-foreground">Expenses:</span>
          <span className="font-semibold text-expense">
            {formatCurrency(monthExpense)}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-muted-foreground">Total:</span>
          <span className="font-semibold">
            {formatCurrency(monthIncome - monthExpense)}
          </span>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-px bg-border rounded-xl overflow-hidden">
        {weekdays.map((wd) => (
          <div
            key={wd}
            className="bg-secondary/80 text-center py-2 text-xs font-semibold text-muted-foreground"
          >
            {wd}
          </div>
        ))}

        {days.map((d) => {
          const inMonth = isSameMonth(d, currentMonth);
          const today = isToday(d);
          const selected = selectedDate && isSameDay(d, selectedDate);
          const { income, expense } = getDayData(d);
          const hasData = income > 0 || expense > 0;
          return (
            <button
              key={d.toISOString()}
              onClick={() => handleDayClick(d)}
              className={`bg-card p-1 sm:p-2 min-h-[60px] sm:min-h-[80px] text-left transition-colors relative flex flex-col ${
                !inMonth ? "opacity-40" : ""
              } ${selected ? "ring-2 ring-primary ring-inset" : ""} ${
                today ? "bg-primary/5" : "hover:bg-secondary/60"
              }`}
            >
              <span
                className={`text-xs font-medium leading-none ${
                  today
                    ? "bg-primary text-primary-foreground w-5 h-5 rounded-full flex items-center justify-center"
                    : ""
                }`}
              >
                {format(d, "d")}
              </span>
              {hasData && inMonth ? (
                <div className="mt-auto space-y-0.5 w-full">
                  {income > 0 && (
                    <div className="text-[10px] sm:text-xs text-income font-medium truncate leading-tight">
                      +{formatCurrency(income)}
                    </div>
                  )}
                  {expense > 0 && (
                    <div className="text-[10px] sm:text-xs text-expense font-medium truncate leading-tight">
                      -{formatCurrency(expense)}
                    </div>
                  )}
                </div>
              ) : null}
              {hasData && inMonth ? (
                <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 flex gap-0.5 sm:hidden">
                  {income > 0 && (
                    <div className="w-1 h-1 rounded-full bg-income" />
                  )}
                  {expense > 0 && (
                    <div className="w-1 h-1 rounded-full bg-expense" />
                  )}
                </div>
              ) : null}
            </button>
          );
        })}
      </div>

      {selectedDate &&
      selectedDayData &&
      selectedDayData.transactions.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-4 pt-4 border-t border-border"
        >
          <h4 className="text-sm font-semibold mb-2">
            {format(selectedDate, "EEEE, MMM d, yyyy")}
          </h4>
          <div className="space-y-1 max-h-[200px] overflow-y-auto">
            {selectedDayData.transactions.map((t) => {
              const cat = t.category ? catMap[t.category] : null;
              const Icon = t.type === "income" ? ArrowDownLeft : cat?.icon;
              return (
                <div
                  key={t.id}
                  className="flex items-center justify-between py-2 px-2 rounded-lg hover:bg-secondary/60 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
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
                      <p className="text-xs font-medium">{t.description}</p>
                      <p className="text-[10px] text-muted-foreground">
                        {t.type === "income" ? "Income" : cat?.label}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-semibold ${
                      t.type === "income" ? "text-income" : "text-expense"
                    }`}
                  >
                    {t.type === "income" ? "+" : "-"}
                    {formatCurrency(t.amount)}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      ) : null}
    </motion.div>
  );
}
