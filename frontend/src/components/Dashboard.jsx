import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import PredictionCard from "./PredictionCard";
import ModelInfoCard from "./ModelInfoCard";
import PredictionHistory from "./PredictionHistory";
import StockChart from "./StockChart";
import TechnicalIndicators from "./TechnicalIndicators";
import MarketIntelligence from "./MarketIntelligence";
import PortfolioCard from "./PortfolioCard";
import AddStockForm from "./AddStockForm";
import MarketOverview from "./MarketOverview";
import StockTicker from "./StockTicker";

export default function Dashboard() {

  return (

    <div className="min-h-screen text-white bg-gradient-to-br from-[#08111f] via-[#0B1220] to-[#131c2d]">

      <Navbar />

      <div className="px-5 pt-5">

        <StockTicker />

      </div>

      <div className="grid grid-cols-12 gap-6 p-6">

        {/* Left Sidebar */}

        <div className="col-span-2">

          <Sidebar />

        </div>

        {/* Center */}

        <div className="col-span-7 flex flex-col gap-5">

          <MarketOverview />

          <StockChart />

          <TechnicalIndicators />

          <MarketIntelligence />

        </div>

        {/* Right */}

        <div className="col-span-3 flex flex-col gap-5">

          <PredictionCard />

          <AddStockForm />

          <PortfolioCard />

        </div>

      </div>

    </div>

  );

}