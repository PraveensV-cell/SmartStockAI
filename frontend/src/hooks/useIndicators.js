import { useEffect, useState } from "react";
import api from "../services/api";

export default function useIndicators(stock) {

  const [indicators, setIndicators] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function fetchIndicators() {

      try {

        const response = await api.get(
          `/indicators/${stock}`
        );

        setIndicators(response.data);

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }

    }

    fetchIndicators();

  }, [stock]);

  return {

    indicators,

    loading

  };

}