import SummaryCard from "./SummaryCard";
import Charts from "./Charts";
import PieChartBox from "./PieChartBox";
import Insights from "./Insights";
import TransactionTable from "./TransactionTable";

export default function Dashboard({
  dark,
  toggleDark,
  transactions,
  deleteTransaction,
}) {
  const data = transactions || [];

  const income = data
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = data
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  const savings =
    income > 0 ? Math.round((balance / income) * 100) : 0;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">
            Dashboard Overview
          </h1>
          <p className="text-gray-400 text-sm">
            Your financial summary at a glance
          </p>
        </div>

        <button
          onClick={toggleDark}
          className={
            dark
              ? "bg-[#1f2937] px-3 py-2 rounded-lg hover:bg-[#374151]"
              : "bg-gray-200 px-3 py-2 rounded-lg hover:bg-gray-300"
          }
        >
          🌙
        </button>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard
          title="Net Balance"
          amount={`₹${Math.abs(balance)}`}
          dark={dark}
          extra={
            balance < 0 ? (
              <span className="text-red-500">Loss</span>
            ) : (
              <span className="text-green-500">Profit</span>
            )
          }
        />

        <SummaryCard
          title="Total Income"
          amount={`₹${income}`}
          dark={dark}
        />

        <SummaryCard
          title="Total Expense"
          amount={`₹${expense}`}
          dark={dark}
        />

        <SummaryCard
          title="Savings Rate"
          amount={`${savings}%`}
          dark={dark}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <Charts data={data} dark={dark} />
        </div>

        <PieChartBox data={data} dark={dark} />
      </div>

      {/* Table */}
      <TransactionTable
        dark={dark}
        data={data}
        onDelete={deleteTransaction}
      />

      {/* Insights */}
      <Insights dark={dark} data={data} />
    </div>
  );
}