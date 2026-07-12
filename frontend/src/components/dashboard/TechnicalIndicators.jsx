import Card from "../ui/Card";

const indicators = [
  { name: "RSI", value: "61.4", color: "text-green-400" },
  { name: "MACD", value: "Bullish", color: "text-green-400" },
  { name: "EMA", value: "Positive", color: "text-blue-400" },
  { name: "ATR", value: "2.84", color: "text-yellow-400" },
  { name: "Volume", value: "8.2M", color: "text-purple-400" },
];

function TechnicalIndicators() {
  return (
    <Card>
      <h2 className="text-xl font-bold mb-6">
        Technical Indicators
      </h2>

      <div className="space-y-4">
        {indicators.map((item, index) => (
          <div
            key={index}
            className="flex justify-between items-center border-b border-slate-700 pb-3"
          >
            <span className="text-slate-300">
              {item.name}
            </span>

            <span className={`font-bold ${item.color}`}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default TechnicalIndicators;
