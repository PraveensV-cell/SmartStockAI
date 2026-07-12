import { useMemo, useState } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useStock } from "../context/StockContext";
import useHistory from "../hooks/useHistory";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function StockChart() {

  const { selectedStock } = useStock();

  const { history, loading } = useHistory(selectedStock);

  const [timeframe, setTimeframe] = useState("1Y");

  const stats = useMemo(() => {

    if (!history.length) return null;

    const first = history[0];
    const last = history[history.length - 1];

    const closes = history.map((item) => item.Close);

    const change = last.Close - first.Close;

    const changePercent = (change / first.Close) * 100;

    return {

      latest: last.Close,

      open: first.Close,

      high: Math.max(...closes),

      low: Math.min(...closes),

      change,

      changePercent,

    };

  }, [history]);

  const filteredHistory = useMemo(() => {

    if (!history.length) return [];

    switch (timeframe) {

      case "1D":
        return history.slice(-1);

      case "1W":
        return history.slice(-7);

      case "1M":
        return history.slice(-30);

      case "3M":
        return history.slice(-90);

      case "6M":
        return history.slice(-180);

      case "1Y":
        return history.slice(-365);

      case "MAX":
        return history;

      default:
        return history;

    }

  }, [history, timeframe]);

  if (loading || !stats) {

    return (

      <div className="rounded-2xl bg-[#111827] border border-slate-800 h-[82vh] flex items-center justify-center">

        <p className="text-slate-400 text-lg">

          Loading Chart...

        </p>

      </div>

    );

  }

  return (

    <div className="rounded-2xl bg-[#111827] border border-slate-800 h-[82vh] p-6">

      {/* Professional Header */}

      <div className="flex justify-between items-start mb-8">

        <div>

          <div className="flex items-center gap-3">

            <h2 className="text-3xl font-bold">

              {selectedStock}

            </h2>

            <span className="bg-blue-600 px-3 py-1 rounded-full text-xs font-semibold">

              NSE

            </span>

          </div>

          <p className="text-slate-400 mt-2">

            Indian Stock Market

          </p>

        </div>

        <div className="text-right">

          <h1 className="text-5xl font-bold text-white">

            ₹{stats.latest.toFixed(2)}

          </h1>

          <div className="flex items-center justify-end gap-2 mt-3">

            {stats.change >= 0 ? (

              <TrendingUp className="text-green-400" />

            ) : (

              <TrendingDown className="text-red-400" />

            )}

            <span
              className={`font-bold ${
                stats.change >= 0
                  ? "text-green-400"
                  : "text-red-400"
              }`}
            >

              {stats.change >= 0 ? "+" : ""}

              ₹{stats.change.toFixed(2)}

              ({stats.changePercent.toFixed(2)}%)

            </span>

          </div>

          <span className="inline-block mt-4 bg-green-600 px-3 py-1 rounded-full text-xs font-semibold">

            ● Market Open

          </span>

        </div>

      </div>

      {/* Timeframe */}

      <div className="flex gap-3 mb-6">

        {["1D", "1W", "1M", "3M", "6M", "1Y", "MAX"].map((time) => (

          <button
            key={time}
            onClick={() => setTimeframe(time)}
            className={`px-4 py-2 rounded-lg transition-all ${
              timeframe === time
                ? "bg-blue-600 text-white"
                : "bg-[#1E293B] hover:bg-blue-500"
            }`}
          >

            {time}

          </button>

        ))}

      </div>

      {/* Chart */}

      <div className="h-[55%]">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart data={filteredHistory}>

            <defs>

              <linearGradient
                id="priceGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="0%"
                  stopColor="#3B82F6"
                  stopOpacity={0.5}
                />

                <stop
                  offset="100%"
                  stopColor="#3B82F6"
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            <CartesianGrid
              stroke="#1E293B"
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="Date"
              tick={{ fill: "#94A3B8", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              tick={{ fill: "#94A3B8", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              domain={["dataMin - 10", "dataMax + 10"]}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#111827",
                border: "1px solid #334155",
                borderRadius: "12px",
                color: "white",
              }}
              formatter={(value) => [
                `₹${Number(value).toFixed(2)}`,
                "Close",
              ]}
            />

            <Area
              type="monotone"
              dataKey="Close"
              stroke="#3B82F6"
              strokeWidth={3}
              fill="url(#priceGradient)"
              animationDuration={1200}
              activeDot={{
                r: 6,
                stroke: "#3B82F6",
                strokeWidth: 2,
              }}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

      {/* KPI Cards */}

            <div className="grid grid-cols-4 gap-4 mt-6">

        <div className="bg-[#0F172A] rounded-xl p-4 border border-slate-700 hover:border-blue-500 transition-all">

          <p className="text-slate-400 text-sm">
            Open
          </p>

          <h2 className="text-xl font-bold">
            ₹{stats.open.toFixed(2)}
          </h2>

        </div>

        <div className="bg-[#0F172A] rounded-xl p-4 border border-slate-700 hover:border-green-500 transition-all">

          <p className="text-slate-400 text-sm">
            High
          </p>

          <h2 className="text-green-400 text-xl font-bold">
            ₹{stats.high.toFixed(2)}
          </h2>

        </div>

        <div className="bg-[#0F172A] rounded-xl p-4 border border-slate-700 hover:border-red-500 transition-all">

          <p className="text-slate-400 text-sm">
            Low
          </p>

          <h2 className="text-red-400 text-xl font-bold">
            ₹{stats.low.toFixed(2)}
          </h2>

        </div>

        <div className="bg-[#0F172A] rounded-xl p-4 border border-slate-700 hover:border-cyan-500 transition-all">

          <p className="text-slate-400 text-sm">
            Close
          </p>

          <h2 className="text-blue-400 text-xl font-bold">
            ₹{stats.latest.toFixed(2)}
          </h2>

        </div>

      </div>

    </div>

  );

}