import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { PortfolioProvider } from "./context/PortfolioContext";
import "./styles/global.css";

import App from "./App.jsx";

import { StockProvider } from "./context/StockContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <StockProvider>
      <PortfolioProvider>

        <App />

      </PortfolioProvider>
    </StockProvider>
  </StrictMode>
);