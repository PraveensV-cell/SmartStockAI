import { useEffect, useState } from "react";
import api from "../services/api";

function usePrediction(stock = "RELIANCE") {

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function fetchPrediction() {

      try {

        const response = await api.post("/predict", {
          stock,
        });

        setPrediction(response.data);

      } catch (error) {

        console.error("Prediction Error:", error);

      } finally {

        setLoading(false);

      }

    }

    fetchPrediction();

  }, [stock]);

  return { prediction, loading };

}

export default usePrediction;