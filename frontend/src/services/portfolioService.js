import api from "./api";

export async function getPortfolio() {

    const res = await api.get("/portfolio");

    return res.data;

}

export async function addPortfolio(stock) {

    const res = await api.post(

        "/portfolio",

        stock

    );

    return res.data;

}

export async function deletePortfolio(symbol) {

    const res = await api.delete(

        `/portfolio/${symbol}`

    );

    return res.data;

}

export async function updatePortfolio(

    symbol,

    quantity

){

    const res = await api.put(

        `/portfolio/${symbol}`,

        {

            quantity

        }

    );

    return res.data;

}