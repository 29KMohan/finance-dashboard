import "../styles/sidebar.css";

export default function Sidebar({ page, setPage }) {
  return (
    <div className="sidebar">
      <h2 className="logo">Zorvyn</h2>

      <div
        className={page === "overview" ? "nav active" : "nav"}
        onClick={() => setPage("overview")}
      >
        Overview
      </div>

      <div
        className={page === "transactions" ? "nav active" : "nav"}
        onClick={() => setPage("transactions")}
      >
        Transactions
      </div>

      <div
        className={page === "insights" ? "nav active" : "nav"}
        onClick={() => setPage("insights")}
      >
        Insights
      </div>
    </div>
  );
}