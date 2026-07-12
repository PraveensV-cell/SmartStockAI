import { useEffect, useState } from "react";
import api from "../services/api";

export default function useWatchlist() {

    const [stocks,setStocks]=useState([]);

    useEffect(()=>{

        async function fetchData(){

            const res=await api.get("/watchlist");

            setStocks(res.data);

        }

        fetchData();

    },[]);

    return stocks;

}