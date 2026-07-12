import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import Card from "../ui/Card";

const data = [
  { day: "Mon", price: 3110 },
  { day: "Tue", price: 3128 },
  { day: "Wed", price: 3142 },
  { day: "Thu", price: 3135 },
  { day: "Fri", price: 3154 },
  { day: "Sat", price: 3162 },
  { day: "Sun", price: 3185 },
];

function ChartContainer() {
  return (
    <Card className="col-span-3">

      <h2 className="text-xl font-bold mb-5">
        Stock Price Trend
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={data}>

          <CartesianGrid stroke="#1E293B" />

          <XAxis dataKey="day" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="price"
            stroke="#3B82F6"
            strokeWidth={3}
          />

        </LineChart>
      </ResponsiveContainer>

    </Card>
  );
}

export default ChartContainer;