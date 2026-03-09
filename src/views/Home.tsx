import { useState } from "react";
import { Plus, Sparkles, List, CalendarDays } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import AddTransactionModal from "@/components/AddTransactionModal";
import BudgetEditor from "@/components/BudgetEditor";
import BudgetTracker from "@/components/BudgetTracker";
import ExpenseChart from "@/components/ExpenseChart";
import SummaryCards from "@/components/SummaryCards";
import TransactionList from "@/components/TransactionList";
import CalendarView from "@/components/CalendarView";

import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  defaultCategories,
  type Transaction,
  type Category,
} from "@/data/defaultCategories";
import {
  totalIncome,
  totalExpenses,
  balance,
  expensesByCategory,
} from "@/utils/calculations";

const Index = () => {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>(
    "pf-transactions",
    [],
  );
  const [categories, setCategories] = useLocalStorage<Category[]>(
    "pf-categories",
    defaultCategories,
  );
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBudgetEditor, setShowBudgetEditor] = useState(false);
  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | null>(null);
  const [view, setView] = useState<"list" | "calendar">("list");

  const income = totalIncome(transactions);
  const expenses = totalExpenses(transactions);
  const bal = balance(transactions);
  const expByCat = expensesByCategory(transactions);

  const handleAddTransaction = (tx: Transaction) => {
    setTransactions((prev) => [...prev, tx]);
  };

  const handleEditTransaction = (tx: Transaction) => {
    setTransactions((prev) => prev.map((t) => (t.id === tx.id ? tx : t)));
    setEditingTransaction(null);
  };
  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };
  const handleSaveBudgets = (updated: Category[]) => {
    setCategories(updated);
  };
  const openEdit = (tx: Transaction) => {
    setEditingTransaction(tx);
    setShowAddModal(true);
  };

  // Deserialize icons lost in localStorage
  const hydratedCategories = categories.map((c) => {
    const def = defaultCategories.find((d) => d.id === c.id);
    return def ? { ...c, icon: def.icon } : c;
  });

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles size={16} className="text-primary-foreground" />
            </div>
            <h1 className="font-display font-bold text-lg">Fin-app</h1>
          </div>
          <Button
            onClick={() => {
              setEditingTransaction(null);
              setShowAddModal(true);
            }}
            size="sm"
            className="gap-1.5"
          >
            <Plus size={16} />
            Add Transaction
          </Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <SummaryCards income={income} expenses={expenses} balance={bal} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ExpenseChart data={expByCat} categories={hydratedCategories} />
          <BudgetTracker
            categories={hydratedCategories}
            expenses={expByCat}
            onEditBudgets={() => setShowBudgetEditor(true)}
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="flex rounded-xl bg-secondary p-1 gap-1">
            <button
              onClick={() => setView("list")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                view === "list"
                  ? "bg-card shadow-sm text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              <List size={14} />
              List
            </button>
            <button
              onClick={() => setView("calendar")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                view === "calendar"
                  ? "bg-card shadow-sm text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              <CalendarDays size={14} />
              Calendar
            </button>
          </div>
        </div>
        {view === "list" ? (
          <TransactionList
            transactions={transactions}
            categories={hydratedCategories}
            onDelete={handleDeleteTransaction}
            onEdit={openEdit}
          />
        ) : (
          <CalendarView
            transactions={transactions}
            categories={hydratedCategories}
          />
        )}

        {/* Positive balance celebration */}
        {transactions.length > 0 && bal > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="finance-card text-center py-4"
          >
            <p className="text-sm text-income font-medium">
              🎉 Great job! You're under budget this month.
            </p>
          </motion.div>
        ) : null}
      </main>

      <AddTransactionModal
        key={editingTransaction?.id ?? "new"}
        open={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          setEditingTransaction(null);
        }}
        onAdd={handleAddTransaction}
        onEdit={handleEditTransaction}
        categories={hydratedCategories}
        editingTransaction={editingTransaction}
      />
      <BudgetEditor
        open={showBudgetEditor}
        onClose={() => setShowBudgetEditor(false)}
        categories={hydratedCategories}
        onSave={handleSaveBudgets}
      />
    </div>
  );
};

export default Index;
