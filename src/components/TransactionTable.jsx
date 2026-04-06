import { useState } from "react";
import "../styles/table.css";

export default function TransactionTable({
  dark,
  data = [],
  onDelete,
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // 🔥 Safe filter (avoid crash if undefined)
  const filteredData = data.filter((t) => {
    const category = t.category || "";
    const type = t.type || "";

    const matchSearch = category
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "all" ? true : type === filter;

    return matchSearch && matchFilter;
  });

  return (
    <div className="table-container animate">
      <h2 className="table-title">Transactions</h2>

      {/* 🔍 FILTER SECTION */}
      <div className="table-controls">
        <input
          className="search-input"
          type="text"
          placeholder="Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="filter-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* 📊 TABLE */}
      <table className="custom-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((t) => (
              <tr key={t.id}>
                <td>{t.date || "-"}</td>

                <td
                  className={
                    t.type === "income"
                      ? "positive"
                      : "negative"
                  }
                >
                  ₹{t.amount}
                </td>

                <td>{t.category}</td>

                <td className="type-badge">
                  {t.type}
                </td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => onDelete(t.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="no-data">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}