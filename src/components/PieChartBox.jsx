import { PieChart, Pie, Cell, Tooltip } from "recharts";

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444"];

export default function PieChartBox({ data = [] }) {
  const grouped = {};

  data.forEach((t) => {
    if (t.type === "expense") {
      grouped[t.category] = (grouped[t.category] || 0) + t.amount;
    }
  });

  const chartData = Object.keys(grouped).map((key) => ({
    name: key,
    value: grouped[key],
  }));

  return (
    <div className="chart-box premium-chart animate">
      <h3>Spending</h3>

      {chartData.length === 0 ? (
        <p className="no-data">No Data</p>
      ) : (
        <PieChart width={260} height={260}>
          <Pie
            data={chartData}
            dataKey="value"
            innerRadius={70}
            outerRadius={100}
            paddingAngle={3}
            animationDuration={900}
          >
            {chartData.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      )}
    </div>
  );
}