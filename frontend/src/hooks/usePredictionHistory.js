import { useEffect, useState } from "react";

import api from "../services/api";

export default function usePredictionHistory() {

    const [history, setHistory] = useState([]);

    const [loading, setLoading] = useState(true);

    async function fetchHistory() {

        try {

            const res = await api.get(

                "/prediction-history"

            );

            setHistory(res.data);

        }

        catch (error) {

            console.error(error);

        }

        finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        fetchHistory();

    }, []);

    return {

        history,

        loading,

        refresh: fetchHistory

    };

}