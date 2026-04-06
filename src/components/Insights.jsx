import "../styles/insights.css";

export default function Insights({ data = [] }) {
  const expenses = data.filter((t) => t.type === "expense");

  const totalExpense = expenses.reduce((a, b) => a + b.amount, 0);

  const categoryMap = {};
  expenses.forEach((t) => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
  });

  const topCategory =
    Object.keys(categoryMap).length > 0
      ? Object.keys(categoryMap).reduce((a, b) =>
          categoryMap[a] > categoryMap[b] ? a : b,
        )
      : "N/A";

  return (
    <div className="table-container animate">
      {" "}
      {data.length === 0 ? (
        <p>No data available</p>
      ) : (
        <>
          <p>Total Expense: ₹{totalExpense}</p>
          <p>Top Category: {topCategory}</p>
          <p>Total Transactions: {data.length}</p>
        </>
      )}
    </div>
  );
}
