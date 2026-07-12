import {
  Activity,
  TrendingUp,
  BarChart3,
  Waves,
} from "lucide-react";

import { useStock } from "../context/StockContext";
import useIndicators from "../hooks/useIndicators";

export default function TechnicalIndicators() {

  const { selectedStock } = useStock();

  const { indicators, loading } =
    useIndicators(selectedStock);

  if (loading || !indicators) {

    return (

      <div className="rounded-2xl bg-[#111827] border border-slate-800 p-6">

        Loading Indicators...

      </div>

    );

  }

  const cards = [

  {
    title: "RSI",
    value: indicators.RSI,
    icon: Activity,
    color: "text-yellow-400",
    status:
      indicators.RSI > 70
        ? "Overbought"
        : indicators.RSI < 30
        ? "Oversold"
        : "Normal",
  },

  {
    title: "EMA 20",
    value: indicators.EMA20,
    icon: TrendingUp,
    color: "text-green-400",
    status: "Trend",
  },

  {
    title: "SMA 20",
    value: indicators.SMA20,
    icon: BarChart3,
    color: "text-blue-400",
    status: "Trend",
  },

  {
    title: "MACD",
    value: indicators.MACD,
    icon: Waves,
    color: "text-purple-400",
    status:
      indicators.MACD > indicators.Signal
        ? "Bullish"
        : "Bearish",
  },

  {
    title: "Signal",
    value: indicators.Signal,
    icon: TrendingUp,
    color: "text-pink-400",
    status: "Signal",
  },

  {
    title: "Upper Band",
    value: indicators.UpperBand,
    icon: TrendingUp,
    color: "text-cyan-400",
    status: "Resistance",
  },

  {
    title: "Lower Band",
    value: indicators.LowerBand,
    icon: TrendingUp,
    color: "text-red-400",
    status: "Support",
  }

];

  return (

    <div className="rounded-2xl bg-[#111827] border border-slate-800 p-6">

      <h2 className="text-xl font-bold mb-6">

        Technical Indicators

      </h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

        {cards.map((card) => {

          const Icon = card.icon;

          return (

            <div
              key={card.title}
              className="bg-[#0F172A] rounded-xl p-4 border border-slate-700 hover:border-blue-500 transition-all"
            >

              <div className="flex justify-between items-center mb-4">

                <p className="text-slate-400 text-sm">

                  {card.title}

                </p>

                <Icon
                  size={18}
                  className={card.color}
                />

              </div>

              <h2 className="text-2xl font-bold">

                  {Number(card.value).toFixed(2)}

                </h2>

                <span
                  className={`mt-3 inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    card.status === "Bullish"
                      ? "bg-green-500/20 text-green-400"
                      : card.status === "Bearish"
                      ? "bg-red-500/20 text-red-400"
                      : "bg-slate-700 text-slate-300"
                  }`}
                >
                  {card.status}
                </span>

            </div>

          );

        })}

      </div>

    </div>

  );

}