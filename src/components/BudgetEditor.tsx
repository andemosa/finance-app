import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Save } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import type { Category } from "@/data/defaultCategories";

interface BudgetEditorProps {
  open: boolean;
  onClose: () => void;
  categories: Category[];
  onSave: (updated: Category[]) => void;
}

export default function BudgetEditor({ open, onClose, categories, onSave }: BudgetEditorProps) {
  const [budgets, setBudgets] = useState<Record<string, number>>(
    Object.fromEntries(categories.map((c) => [c.id, c.budget]))
  );

  const handleSave = () => {
    const updated = categories.map((c) => ({ ...c, budget: budgets[c.id] ?? c.budget }));
    onSave(updated);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-card rounded-2xl shadow-lg w-full max-w-sm p-6" style={{ boxShadow: "var(--shadow-lg)" }}>
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display font-bold text-lg">Edit Budgets</h2>
                <button onClick={onClose} className="p-1 rounded-lg hover:bg-secondary transition-colors">
                  <X size={18} />
                </button>
              </div>
              <div className="space-y-3">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <div key={cat.id} className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: cat.chartColor + "18" }}
                      >
                        <Icon size={16} style={{ color: cat.chartColor }} />
                      </div>
                      <div className="flex-1">
                        <span className="text-sm font-medium">{cat.label}</span>
                      </div>
                      <div className="w-24">
                        <Input
                          type="number"
                          min={0}
                          value={budgets[cat.id]}
                          onChange={(e) =>
                            setBudgets((prev) => ({ ...prev, [cat.id]: Number(e.target.value) }))
                          }
                          className="text-right text-sm font-medium"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <Button onClick={handleSave} className="w-full mt-5 gap-2" size="lg">
                <Save size={16} />
                Save Budgets
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
