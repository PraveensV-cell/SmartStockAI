import Card from "../ui/Card";
import Badge from "../ui/Badge";

const marketData = [
  {
    title: "NIFTY 50",
    value: "24,982.40",
    change: "+1.24%",
    positive: true,
  },
  {
    title: "RELIANCE",
    value: "₹3,154.25",
    change: "+0.84%",
    positive: true,
  },
  {
    title: "TCS",
    value: "₹4,215.30",
    change: "-0.32%",
    positive: false,
  },
  {
    title: "AI Confidence",
    value: "94%",
    change: "BUY",
    positive: true,
  },
];

function MarketOverview() {
  return (
    <>
      <div className="flex items-center justify-between mb-6">

        <div>
          <h2 className="text-3xl font-bold">
            Market Overview
          </h2>

          <p className="text-slate-400">
            AI Powered Market Summary
          </p>
        </div>

        <Badge
          text="LIVE"
          color="green"
        />

      </div>

      <div className="grid grid-cols-4 gap-6">

        {marketData.map((item, index) => (

          <Card key={index}>

            <p className="text-slate-400 mb-2">
              {item.title}
            </p>

            <h2 className="text-3xl font-bold">
              {item.value}
            </h2>

            <p
              className={`mt-3 font-semibold ${
                item.positive
                  ? "text-green-400"
                  : "text-red-400"
              }`}
            >
              {item.change}
            </p>

          </Card>

        ))}

      </div>
    </>
  );
}

export default MarketOverview;