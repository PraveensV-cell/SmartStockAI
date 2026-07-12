import usePortfolioApi from "../hooks/usePortfolioApi";
import useWatchlist from "../hooks/useWatchlist";
import { FolderOpen } from "lucide-react";
import PortfolioStats from "./PortfolioStats";
import PortfolioPieChart from "./PortfolioPieChart";
import PortfolioPerformanceChart from "./PortfolioPerformanceChart";

export default function PortfolioCard() {

  const stocks = useWatchlist();

  const {

      portfolio,

      removeStock,

      updateShares,

      loading

  } = usePortfolioApi();
  
  if (loading) {

      return (

          <div className="rounded-2xl bg-[#111827] border border-slate-800 p-6">

              Loading Portfolio...

          </div>

      );

  }

  const holdings = portfolio.map((item) => {

    const stock = stocks.find(
      (s) => s.symbol === item.symbol
    );

    const price = stock ? stock.price : 0;

    return {
      ...item,

      price,

      investment:

          item.buy_price *

          item.quantity,

      value:

          item.quantity *

          price,

      profit:

          (item.quantity * price)

          -

          (item.buy_price * item.quantity),
    };

  });

  const totalValue = holdings.reduce(
    (sum, item) => sum + item.value,
    0
  );

  const totalInvestment = holdings.reduce(
    (sum, item) => sum + item.investment,
    0
  );

  const totalProfit =
    totalValue - totalInvestment;

  const returnPercentage =
    totalInvestment > 0
      ? (totalProfit / totalInvestment) * 100
      : 0;

  return (

    <div className="rounded-2xl bg-[#111827] border border-slate-800 p-6">

      <h2 className="text-xl font-bold mb-6">
        💼 My Portfolio
      </h2>

      {/* Empty Portfolio */}

      {holdings.length === 0 ? (

        <div className="flex flex-col items-center justify-center text-center py-16">

          <FolderOpen
            size={70}
            className="text-slate-500 mb-6"
          />

          <h3 className="text-2xl font-bold">

            No Holdings Yet

          </h3>

          <p className="text-slate-400 mt-3 max-w-xs">

            Start building your investment portfolio
            by adding your first stock using the
            form above.

          </p>

        </div>

      ) : (

        <>
        <PortfolioStats

            totalInvestment={totalInvestment}

            totalValue={totalValue}

            totalProfit={totalProfit}

            returnPercentage={returnPercentage}

          />

          <PortfolioPieChart holdings={holdings} />
          <PortfolioPerformanceChart holdings={holdings} />

          {/* Holdings */}

          <div className="space-y-4">

            {holdings.map((stock) => (

              <div
                key={stock.symbol}
                className="flex justify-between items-center bg-[#0F172A] rounded-xl p-4 border border-slate-700 hover:border-blue-500 transition-all"
              >

                {/* Left */}

                <div>

                  <h3 className="font-semibold text-lg">
                    {stock.symbol}
                  </h3>

                  <div className="flex items-center gap-3 mt-3">

                    <button
                      onClick={() =>
                        updateShares(
                          stock.symbol,
                          Math.max(stock.quantity - 1, 1)
                        )
                      }
                      className="w-8 h-8 rounded-lg bg-red-500 hover:bg-red-600 transition"
                    >
                      -
                    </button>

                    <span className="font-bold text-lg">
                      {stock.quantity}
                    </span>

                    <button
                      onClick={() =>
                        updateShares(
                          stock.symbol,
                          stock.quantity + 1
                        )
                      }
                      className="w-8 h-8 rounded-lg bg-green-500 hover:bg-green-600 transition"
                    >
                      +
                    </button>

                  </div>

                </div>

                {/* Right */}

                <div className="text-right">

                  <h3 className="font-bold text-green-400 text-xl">

                    ₹{stock.value.toFixed(2)}

                  </h3>

                  <p
                    className={`text-sm mt-1 ${
                      stock.profit >= 0
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >

                    {stock.profit >= 0 ? "+" : ""}

                    ₹{stock.profit.toFixed(2)}

                  </p>

                </div>

              </div>

            ))}

          </div>

          {/* Summary */}

          <div className="border-t border-slate-700 mt-6 pt-6 space-y-3">

            <div className="flex justify-between">

              <span>Investment</span>

              <span>

                ₹{totalInvestment.toFixed(2)}

              </span>

            </div>

            <div className="flex justify-between">

              <span>Current Value</span>

              <span className="text-green-400">

                ₹{totalValue.toFixed(2)}

              </span>

            </div>

            <div className="flex justify-between">

              <span>Profit / Loss</span>

              <span
                className={
                  totalProfit >= 0
                    ? "text-green-400"
                    : "text-red-400"
                }
              >

                {totalProfit >= 0 ? "+" : ""}

                ₹{totalProfit.toFixed(2)}

              </span>

            </div>

            <div className="flex justify-between">

              <span>Return</span>

              <span
                className={
                  returnPercentage >= 0
                    ? "text-green-400"
                    : "text-red-400"
                }
              >

                {returnPercentage.toFixed(2)}%

              </span>

            </div>

          </div>

        </>

      )}

    </div>

  );

}