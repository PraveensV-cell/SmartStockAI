import { useMemo, useState } from "react";
import {
  Search,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

import { useStock } from "../context/StockContext";
import useWatchlist from "../hooks/useWatchlist";

export default function Sidebar() {

  const watchlist = useWatchlist();

  const { selectedStock, setSelectedStock } = useStock();

  const [search, setSearch] = useState("");

  const filteredStocks = useMemo(() => {

    return watchlist.filter(stock =>
      stock.symbol
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  }, [watchlist, search]);

  return (

    <div className="bg-[#111827] border border-slate-800 rounded-2xl h-[82vh] p-5">

      <h2 className="text-xl font-bold mb-5">

        ⭐ Watchlist

      </h2>

      <div className="flex items-center bg-[#1E293B] rounded-lg px-3 py-2 mb-6">

        <Search
          size={18}
          className="text-slate-400"
        />

        <input
          type="text"
          placeholder="Search Stock..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          className="bg-transparent ml-2 outline-none text-white w-full"
        />

      </div>

      <div className="space-y-3 overflow-y-auto h-[88%]">

        {filteredStocks.map((stock)=>(

          <div

            key={stock.symbol}

            onClick={()=>setSelectedStock(stock.symbol)}

            className={`rounded-xl p-4 cursor-pointer transition-all duration-300 hover:scale-[1.03] active:scale-[0.98]

              ${
                selectedStock === stock.symbol

                  ? "bg-blue-600 shadow-lg shadow-blue-500/20"

                  : "bg-[#0F172A] hover:bg-[#1E293B]"

              }`}

          >

            <div className="flex justify-between items-center">

              <div className="flex items-center gap-3">

                {

                  stock.trend==="up"

                  ?

                  <TrendingUp
                    className="text-green-400"
                    size={18}
                  />

                  :

                  <TrendingDown
                    className="text-red-400"
                    size={18}
                  />

                }

                <div>

                  <h3 className="font-semibold">

                    {stock.symbol}

                  </h3>

                  <p className="text-xs text-slate-400">

                    ₹{stock.price}

                  </p>

                </div>

              </div>

              <span

                className={

                  stock.trend==="up"

                  ?

                  "text-green-400 font-semibold"

                  :

                  "text-red-400 font-semibold"

                }

              >

                {stock.change}%

              </span>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}