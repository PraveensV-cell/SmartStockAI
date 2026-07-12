import { TrendingUp, TrendingDown } from "lucide-react";

export default function MarketOverview() {

  const indices = [
    {
      name: "NIFTY 50",
      value: "25,421.35",
      change: "+1.12%",
      positive: true,
    },
    {
      name: "SENSEX",
      value: "83,108.41",
      change: "+0.94%",
      positive: true,
    },
    {
      name: "BANK NIFTY",
      value: "57,320.15",
      change: "-0.41%",
      positive: false,
    },
    {
      name: "INDIA VIX",
      value: "12.42",
      change: "+2.18%",
      positive: true,
    },
  ];

  return (

    <div className="grid grid-cols-4 gap-4 mb-6">

      {indices.map((item) => (

        <div
          key={item.name}
          className="rounded-xl bg-[#111827] border border-slate-800 p-5 hover:border-blue-500 transition-all"
        >

          <p className="text-slate-400 text-sm">

            {item.name}

          </p>

          <h2 className="text-2xl font-bold mt-2">

            {item.value}

          </h2>

          <div className="flex items-center gap-2 mt-3">

            {item.positive ? (

              <TrendingUp
                className="text-green-400"
                size={18}
              />

            ) : (

              <TrendingDown
                className="text-red-400"
                size={18}
              />

            )}

            <span
              className={
                item.positive
                  ? "text-green-400 font-semibold"
                  : "text-red-400 font-semibold"
              }
            >

              {item.change}

            </span>

          </div>

        </div>

      ))}

    </div>

  );

}