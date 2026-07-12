import { useEffect, useState } from "react";
import api from "../services/api";

export default function usePortfolio() {

    const [portfolio, setPortfolio] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function fetchPortfolio() {

            try {

                const res = await api.get("/portfolio");

                setPortfolio(res.data);

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);

            }

        }

        fetchPortfolio();

    }, []);

    return {

        portfolio,

        loading

    };

}