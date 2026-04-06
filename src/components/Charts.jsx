import {
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function Charts({ dark }) {
  const data = [
    { name: "Jan", amount: 4000 },
    { name: "Feb", amount: 3000 },
    { name: "Mar", amount: 5000 },
  ];

  return (
    <div className={`chart-box animate ${dark ? "dark" : ""}`}>
      <h2 className="chart-title">Analytics</h2>

      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data}>
          <CartesianGrid className="chart-grid" strokeDasharray="4 4" />

          <XAxis dataKey="name" className="chart-axis" />
          <YAxis className="chart-axis" />

          <Tooltip wrapperClassName="chart-tooltip" />

          <defs>
            <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" className="chart-gradient-top" />
              <stop offset="95%" className="chart-gradient-bottom" />
            </linearGradient>
          </defs>

          <Area
            type="monotone"
            dataKey="amount"
            className="chart-area"
            fill="url(#colorAmt)"
          />

          <Line
            type="monotone"
            dataKey="amount"
            className="chart-line"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}