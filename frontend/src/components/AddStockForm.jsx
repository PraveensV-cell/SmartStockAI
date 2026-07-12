import { useState } from "react";
import { usePortfolio } from "../context/PortfolioContext";

export default function AddStockForm() {

  const { addStock } = usePortfolio();

  const [symbol, setSymbol] = useState("");
  const [shares, setShares] = useState("");
  const [buyPrice, setBuyPrice] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!symbol || !shares || !buyPrice) return;

    addStock(
      symbol.toUpperCase(),
      Number(shares),
      Number(buyPrice)
    );

    setSymbol("");
    setShares("");
    setBuyPrice("");
  }

  return (
    <div className="rounded-2xl bg-[#111827] border border-slate-800 p-5">

      <h2 className="text-lg font-bold mb-4">
        ➕ Add Stock
      </h2>

      <form onSubmit={handleSubmit} className="space-y-3">

        <input
          type="text"
          placeholder="Stock Symbol"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-3 outline-none"
        />

        <input
          type="number"
          placeholder="Shares"
          value={shares}
          onChange={(e) => setShares(e.target.value)}
          className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-3 outline-none"
        />

        <input
          type="number"
          placeholder="Buy Price"
          value={buyPrice}
          onChange={(e) => setBuyPrice(e.target.value)}
          className="w-full bg-[#0F172A] border border-slate-700 rounded-lg p-3 outline-none"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all duration-300 rounded-lg py-3 font-semibold shadow-lg hover:shadow-blue-500/30"
        >
          Add Stock
        </button>

      </form>

    </div>
  );
}