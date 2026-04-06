import { useState, useEffect } from "react";
import SummaryCard from "./components/SummaryCard";
import TransactionTable from "./components/TransactionTable";
import Insights from "./components/Insights";
import Charts from "./components/Charts";
import PieChartBox from "./components/PieChartBox";
import AddTransactionModal from "./components/AddTransactionModal";
import "./styles/global.css";

export default function App() {
  const [dark, setDark] = useState(false);
  const [role, setRole] = useState("admin");
  const [showModal, setShowModal] = useState(false);

  // ✅ LOCAL STORAGE + DEFAULT DATA
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            date: "2026-04-01",
            amount: 10000,
            category: "Salary",
            type: "income",
          },
          {
            id: 2,
            date: "2026-04-02",
            amount: 2000,
            category: "Food",
            type: "expense",
          },
          {
            id: 3,
            date: "2026-04-03",
            amount: 3000,
            category: "Freelance",
            type: "income",
          },
          {
            id: 4,
            date: "2026-04-04",
            amount: 1500,
            category: "Shopping",
            type: "expense",
          },
        ];
  });

  // ✅ SAVE TO LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // ✅ ADD TRANSACTION
  const addTransaction = (t) => {
    setTransactions((prev) => [...prev, { ...t, id: Date.now() }]);
  };

  // ✅ DELETE
  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  // ✅ CALCULATIONS
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <div className={dark ? "layout dark" : "layout"}>
      <div className="main">

        {/* HEADER */}
        <div className="header">
          <div>
            <h1>Finance Dashboard</h1>
            <p>Your financial summary at a glance</p>
          </div>

          <div className="header-controls">
            <select onChange={(e) => setRole(e.target.value)}>
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>

            <button onClick={() => setDark(!dark)}>
              {dark ? "Dark" : "Light"}
            </button>
          </div>
        </div>

        {/* CARDS */}
        <div className="cards">
          <SummaryCard title="Balance" amount={balance} />
          <SummaryCard title="Income" amount={income} />
          <SummaryCard title="Expense" amount={expense} />
        </div>

        {/* ADD BUTTON */}
        {role === "admin" && (
          <button
            className="add-btn"
            onClick={() => setShowModal(true)}
          >
            + Add Transaction
          </button>
        )}

        {/* MODAL */}
        {showModal && (
          <AddTransactionModal
            onClose={() => setShowModal(false)}
            onAdd={addTransaction}
          />
        )}

        {/* CHARTS */}
        <div className="charts">
          <Charts data={transactions} dark={dark} />
          <PieChartBox data={transactions} />
        </div>

        {/* TABLE */}
        <TransactionTable
          data={transactions}
          onDelete={deleteTransaction}
        />

        {/* INSIGHTS */}
        <Insights data={transactions} />
      </div>
    </div>
  );
}