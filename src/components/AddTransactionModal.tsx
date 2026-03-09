import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Save } from "lucide-react";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { useToast } from "./ui/use-toast";

import type {
  Category,
  CategoryId,
  Transaction,
} from "@/data/defaultCategories";

interface AddTransactionModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (tx: Transaction) => void;
  onEdit?: (tx: Transaction) => void;
  categories: Category[];
  editingTransaction?: Transaction | null;
}

export default function AddTransactionModal({
  open,
  onClose,
  onAdd,
  onEdit,
  categories,
  editingTransaction,
}: AddTransactionModalProps) {
  const { toast } = useToast();

  const isEditing = !!editingTransaction;

  const [type, setType] = useState<"expense" | "income">(
    editingTransaction?.type ?? "expense",
  );

  const [amount, setAmount] = useState(
    editingTransaction ? String(editingTransaction.amount) : "",
  );

  const [category, setCategory] = useState<CategoryId>(
    editingTransaction?.category ?? "food",
  );

  const [description, setDescription] = useState(
    editingTransaction?.description ?? "",
  );

  const [date, setDate] = useState(
    editingTransaction
      ? format(new Date(editingTransaction.date), "yyyy-MM-dd")
      : format(new Date(), "yyyy-MM-dd"),
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const numAmount = parseFloat(amount);

    if (!numAmount || numAmount <= 0) {
      toast({
        description: "Number must be greater than zero",
      });
      return;
    }

    const selectedDate = new Date(date);
    const today = new Date();

    if (selectedDate > today) {
      toast({
        description: "Cannot add a transaction for a future date",
      });
      return;
    }

    const tx: Transaction = {
      id: isEditing ? editingTransaction!.id : crypto.randomUUID(),
      amount: numAmount,
      category: type === "expense" ? category : null,
      description:
        description ||
        (type === "income"
          ? "Income"
          : categories.find((c) => c.id === category)!.label),
      date: new Date(date).toISOString(),
      type,
    };

    if (isEditing && onEdit) {
      onEdit(tx);
    } else {
      onAdd(tx);
    }

    setAmount("");
    setDescription("");
    setDate(format(new Date(), "yyyy-MM-dd"));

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
            <div
              className="bg-card rounded-2xl shadow-lg w-full max-w-md max-h-[90vh] flex flex-col"
              style={{ boxShadow: "var(--shadow-lg)" }}
            >
              <div className="flex items-center justify-between p-6 pb-4">
                <h2 className="font-display font-bold text-lg">
                  {isEditing ? "Edit Transaction" : "Add Transaction"}
                </h2>

                <button
                  onClick={onClose}
                  className="p-1 rounded-lg hover:bg-secondary transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-4 overflow-y-auto overscroll-contain px-6 pb-6"
              >
                <div className="flex rounded-xl bg-secondary p-1 gap-1">
                  {(["expense", "income"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                        type === t
                          ? t === "expense"
                            ? "bg-card text-expense shadow-sm"
                            : "bg-card text-income shadow-sm"
                          : "text-muted-foreground"
                      }`}
                    >
                      {t === "expense" ? "Expense" : "Income"}
                    </button>
                  ))}
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground">
                    Amount (₦)
                  </Label>

                  <Input
                    type="number"
                    step="0.01"
                    min="0.01"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="mt-1 text-lg font-display font-bold"
                    required
                  />
                </div>

                {type === "expense" && (
                  <div>
                    <Label className="text-xs text-muted-foreground">
                      Category
                    </Label>

                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-1.5">
                      {categories.map((cat) => {
                        const Icon = cat.icon;

                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setCategory(cat.id)}
                            className={`flex flex-col items-center gap-1 p-2.5 rounded-xl text-xs transition-all ${
                              category === cat.id
                                ? "bg-primary/10 ring-2 ring-primary/30"
                                : "hover:bg-secondary"
                            }`}
                          >
                            <Icon size={18} style={{ color: cat.chartColor }} />
                            <span className="font-medium">{cat.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div>
                  <Label className="text-xs text-muted-foreground">
                    Description
                  </Label>

                  <Input
                    placeholder="What was this for?"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground">Date</Label>

                  <Input
                    type="date"
                    value={date}
                    max={format(new Date(), "yyyy-MM-dd")}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-1"
                  />
                </div>

                <Button type="submit" className="w-full gap-2" size="lg">
                  {isEditing ? <Save size={16} /> : <Plus size={16} />}
                  {isEditing
                    ? "Save Changes"
                    : `Add ${type === "expense" ? "Expense" : "Income"}`}
                </Button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
