import { useState, useEffect } from "react";
import SummaryCard from "./components/SummaryCard";
import Charts from "./components/Charts";
import PieChartBox from "./components/PieChartBox";
import TransactionTable from "./components/TransactionTable";
import Insights from "./components/Insights";
import AddTransactionModal from "./components/AddTransactionModal";

import "./styles/global.css";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [role, setRole] = useState("viewer");
  const [showModal, setShowModal] = useState(false);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("transactions")) || [];
    setTransactions(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (t) => {
    setTransactions((prev) => [...prev, t]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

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
        <div className="header premium-header">
          <div>
            <h1>Finance Dashboard</h1>
            <p>Track. Analyze. Improve.</p>
          </div>

          <div className="header-controls">
            <select
              className="role-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
            <button onClick={() => setDark(!dark)} className="toggle-btn">
              {dark ? "☀️ Light" : "🌙 Dark"}
            </button>

            {role === "admin" && (
              <button className="add-btn" onClick={() => setShowModal(true)}>
                + Add
              </button>
            )}
          </div>
        </div>

        {/* CARDS */}
        <div className="cards">
          <SummaryCard title="Balance" amount={balance} />
          <SummaryCard title="Income" amount={income} />
          <SummaryCard title="Expense" amount={expense} />
        </div>

        {/* CHARTS */}
        <div className="charts">
          <Charts data={transactions} />
          <PieChartBox data={transactions} />
        </div>

        <TransactionTable data={transactions} onDelete={deleteTransaction} />

        <Insights data={transactions} />

        {showModal && (
          <AddTransactionModal
            onClose={() => setShowModal(false)}
            onAdd={addTransaction}
          />
        )}
      </div>
    </div>
  );
}

export default App;
