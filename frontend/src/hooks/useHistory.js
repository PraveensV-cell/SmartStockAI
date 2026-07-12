import { useEffect, useState } from "react";
import api from "../services/api";

function useHistory(stock = "RELIANCE") {

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function fetchHistory() {

      try {

        const response = await api.get(`/history/${stock}`);

        setHistory(response.data);

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }

    }

    fetchHistory();

  }, [stock]);

  return { history, loading };

}

export default useHistory;