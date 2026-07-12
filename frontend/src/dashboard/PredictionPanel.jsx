import usePrediction from "../hooks/usePrediction";

function PredictionPanel() {

    const { prediction, loading } = usePrediction();

    if (loading) {

        return (
            <div className="panel">
                Loading Prediction...
            </div>
        );

    }

    return (

        <div className="panel">

            <h2>AI Prediction</h2>

            <h1 style={{ color: "#22c55e" }}>

                {prediction.signal}

            </h1>

            <h3>

                ₹ {prediction.predicted_price}

            </h3>

            <p>

                Confidence :
                {prediction.confidence} %

            </p>

        </div>

    );

}

export default PredictionPanel;