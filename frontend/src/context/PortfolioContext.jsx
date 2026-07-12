import { createContext, useContext, useEffect, useState } from "react";

const PortfolioContext = createContext();

export function PortfolioProvider({ children }) {

  const [portfolio, setPortfolio] = useState(() => {

    const saved = localStorage.getItem("portfolio");

    return saved
      ? JSON.parse(saved)
      : [
            {
                symbol: "RELIANCE",
                shares: 10,
                buyPrice: 2850
            },

            {
                symbol: "TCS",
                shares: 5,
                buyPrice: 3950
            }
]

  });

  useEffect(() => {

    localStorage.setItem(
      "portfolio",
      JSON.stringify(portfolio)
    );

  }, [portfolio]);

  function addStock(symbol, shares, buyPrice) {

    const exists = portfolio.some(
        stock => stock.symbol === symbol
    );

    if (exists) return;

    setPortfolio(prev => [

        ...prev,

        {

        symbol,

        shares: Number(shares),

        buyPrice: Number(buyPrice)

        }

    ]);

    }


  function removeStock(symbol) {

    setPortfolio(prev =>
      prev.filter(stock => stock.symbol !== symbol)
    );

  }

  function updateShares(symbol, shares) {

    setPortfolio(prev =>
      prev.map(stock =>
        stock.symbol === symbol
          ? {
              ...stock,
              shares: Number(shares)
            }
          : stock
      )
    );

  }

  return (

    <PortfolioContext.Provider
      value={{
        portfolio,
        addStock,
        removeStock,
        updateShares
      }}
    >

      {children}

    </PortfolioContext.Provider>

  );

}

export function usePortfolio() {

  return useContext(PortfolioContext);

}