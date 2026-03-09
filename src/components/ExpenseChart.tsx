import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";

import type { Category, CategoryId } from "@/data/defaultCategories";
import { formatCurrency } from "@/utils/calculations";

interface ExpenseChartProps {
  data: Record<CategoryId, number>;
  categories: Category[];
}

export default function ExpenseChart({ data, categories }: ExpenseChartProps) {
  const chartData = categories
    .map((c) => ({ name: c.label, value: data[c.id] || 0, color: c.chartColor }))
    .filter((d) => d.value > 0);

  const total = chartData.reduce((s, d) => s + d.value, 0);

  if (chartData.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="finance-card flex flex-col items-center justify-center h-[340px]"
      >
        <p className="text-muted-foreground text-sm">No expenses yet to visualize.</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="finance-card"
    >
      <h3 className="font-display font-semibold text-lg mb-4">Spending Breakdown</h3>
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="w-full md:w-1/2 h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name) => [
                  `${formatCurrency(value as number)} (${(((value as number) / total) * 100).toFixed(0)}%)`,
                  name,
                ]}
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  fontSize: "13px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-col gap-2 w-full md:w-1/2">
          {chartData.map((d) => (
            <div key={d.name} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="font-medium">{d.name}</span>
              </div>
              <span className="text-muted-foreground">{formatCurrency(d.value)}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
