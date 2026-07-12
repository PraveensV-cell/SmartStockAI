import { useEffect, useState } from "react";

import {

    getPortfolio,

    deletePortfolio,

    updatePortfolio

}

from "../services/portfolioService";

export default function usePortfolioApi() {

    const [portfolio, setPortfolio] = useState([]);

    const [loading, setLoading] = useState(true);

    async function loadPortfolio() {

        const data = await getPortfolio();

        setPortfolio(data);

        setLoading(false);

    }

    async function removeStock(symbol) {

        await deletePortfolio(symbol);

        loadPortfolio();

    }

    async function updateShares(

        symbol,

        quantity

    ){

        await updatePortfolio(

            symbol,

            quantity

        );

        loadPortfolio();

    }


    useEffect(() => {

        loadPortfolio();

    }, []);

    return{

        portfolio,

        loading,

        removeStock,

        updateShares,

        refresh:loadPortfolio

    }

}