import Card from "../ui/Card";
import Badge from "../ui/Badge";
import usePrediction from "../../hooks/usePrediction";

function AIPrediction() {

  const { prediction, loading } = usePrediction("RELIANCE");

  if (loading) {
    return (
      <Card>
        <h2>Loading Prediction...</h2>
      </Card>
    );
  }

  return (
    <Card>

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-xl font-bold">
          AI Prediction
        </h2>

        <Badge
          text={prediction.signal}
          color={prediction.signal === "BUY" ? "green" : "red"}
        />

      </div>

      <h1 className="text-5xl font-bold text-blue-400">
        ₹{prediction.predicted_price}
      </h1>

      <p className="mt-3 text-slate-400">
        Model: {prediction.model}
      </p>

      <div className="mt-6">

        <p className="mb-2">
          Confidence
        </p>

        <div className="w-full bg-slate-700 rounded-full h-3">

          <div
            className="bg-green-500 h-3 rounded-full"
            style={{
              width: `${prediction.confidence}%`
            }}
          />

        </div>

        <p className="mt-2 text-green-400">
          {prediction.confidence}%
        </p>

      </div>

    </Card>
  );

}

export default AIPrediction;