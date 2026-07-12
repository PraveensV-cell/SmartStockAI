import MarketOverview from "../components/dashboard/MarketOverview";
import ChartContainer from "../components/dashboard/ChartContainer";
import AIPrediction from "../components/dashboard/AIPrediction";
import TechnicalIndicators from "../components/dashboard/TechnicalIndicators";
import ModelPerformance from "../components/dashboard/ModelPerformance";

function Dashboard() {

  return (

    <div className="space-y-8">

      <MarketOverview />

      <div className="grid grid-cols-4 gap-6">

        <ChartContainer />

        <AIPrediction />

      </div>

      <div className="grid grid-cols-2 gap-6">

        <TechnicalIndicators />

        <ModelPerformance />

      </div>

    </div>

  );

}

export default Dashboard;