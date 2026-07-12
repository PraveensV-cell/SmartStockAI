import { useEffect, useState } from "react";
import axios from "axios";

export default function useLiveMarket(stock) {

    const [marketData, setMarketData] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState(null);

    async function fetchMarketData() {

        try {

            const response = await axios.get(

                `http://localhost:5000/market/live/${stock}`

            );

            setMarketData(response.data);

            setError(null);

        }

        catch (err) {

            setError(err.message);

        }

        finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        if (!stock) return;

        fetchMarketData();

        const interval = setInterval(() => {

            fetchMarketData();

        }, 60000);

        return () => clearInterval(interval);

    }, [stock]);

    return {

        marketData,

        loading,

        error

    };

}