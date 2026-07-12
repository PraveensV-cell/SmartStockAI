import { TrendingUp, TrendingDown } from "lucide-react";

export default function StockTicker() {

  const stocks = [

    {
      symbol: "RELIANCE",
      price: "₹2945.25",
      change: "+1.42%",
      positive: true,
    },

    {
      symbol: "TCS",
      price: "₹3874.80",
      change: "-0.63%",
      positive: false,
    },

    {
      symbol: "INFY",
      price: "₹1688.50",
      change: "+0.84%",
      positive: true,
    },

    {
      symbol: "HDFCBANK",
      price: "₹1994.15",
      change: "+2.31%",
      positive: true,
    },

    {
      symbol: "ICICIBANK",
      price: "₹1534.70",
      change: "+1.17%",
      positive: true,
    },

    {
      symbol: "SBIN",
      price: "₹934.65",
      change: "+0.58%",
      positive: true,
    },

  ];

  return (

    <div className="overflow-hidden rounded-xl bg-[#111827] border border-slate-800">

      <div className="ticker flex whitespace-nowrap">

        {[...stocks, ...stocks].map((stock, index) => (

          <div
            key={index}
            className="flex items-center gap-3 px-8 py-3"
          >

            {stock.positive ? (

              <TrendingUp
                size={18}
                className="text-green-400"
              />

            ) : (

              <TrendingDown
                size={18}
                className="text-red-400"
              />

            )}

            <span className="font-semibold">

              {stock.symbol}

            </span>

            <span>

              {stock.price}

            </span>

            <span
              className={
                stock.positive
                  ? "text-green-400"
                  : "text-red-400"
              }
            >

              {stock.change}

            </span>

          </div>

        ))}

      </div>

    </div>

  );

}