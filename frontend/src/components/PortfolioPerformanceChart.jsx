import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function PortfolioPerformanceChart({ holdings }) {

  const data = holdings.map((stock) => ({
    name: stock.symbol,
    value: Number(stock.value.toFixed(2)),
  }));

  if (data.length === 0) return null;

  return (

    <div className="rounded-2xl bg-[#0F172A] border border-slate-700 p-5 mb-6">

      <h2 className="text-lg font-bold mb-4">
        Portfolio Performance
      </h2>

      <div className="h-72">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={data}>

            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

            <XAxis
              dataKey="name"
              stroke="#94A3B8"
            />

            <YAxis stroke="#94A3B8" />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="value"
              stroke="#3B82F6"
              strokeWidth={3}
              dot={{ r: 5 }}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}