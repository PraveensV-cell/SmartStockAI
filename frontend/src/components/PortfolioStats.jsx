import {
  Wallet,
  TrendingUp,
  IndianRupee,
  BarChart3,
} from "lucide-react";

export default function PortfolioStats({

  totalInvestment,

  totalValue,

  totalProfit,

  returnPercentage,

}) {

  const cards = [

    {
      title: "Investment",
      value: `₹${totalInvestment.toFixed(2)}`,
      icon: Wallet,
      color: "text-blue-400",
    },

    {
      title: "Current Value",
      value: `₹${totalValue.toFixed(2)}`,
      icon: IndianRupee,
      color: "text-green-400",
    },

    {
      title: "Profit / Loss",
      value: `${totalProfit >= 0 ? "+" : ""}₹${totalProfit.toFixed(2)}`,
      icon: TrendingUp,
      color:
        totalProfit >= 0
          ? "text-green-400"
          : "text-red-400",
    },

    {
      title: "Return",
      value: `${returnPercentage.toFixed(2)}%`,
      icon: BarChart3,
      color:
        returnPercentage >= 0
          ? "text-green-400"
          : "text-red-400",
    },

  ];

  return (

    <div className="grid grid-cols-2 gap-4 mb-6">

      {cards.map((card) => {

        const Icon = card.icon;

        return (

          <div
            key={card.title}
            className="rounded-xl bg-[#0F172A] border border-slate-700 p-4 hover:border-blue-500 transition-all"
          >

            <div className="flex items-center justify-between">

              <span className="text-slate-400 text-sm">

                {card.title}

              </span>

              <Icon
                size={20}
                className={card.color}
              />

            </div>

            <h2
              className={`mt-4 text-xl font-bold ${card.color}`}
            >

              {card.value}

            </h2>

          </div>

        );

      })}

    </div>

  );

}