import { useEffect, useState } from "react";
import api from "../services/api";

export default function useRecommendation(stock){

    const [data,setData]=useState(null);

    const [loading,setLoading]=useState(true);

    useEffect(()=>{

        async function load(){

            try{

                const res=await api.get(
                    `/recommendation/${stock}`
                );

                setData(res.data);

            }

            catch(err){

                console.error(err);

            }

            finally{

                setLoading(false);

            }

        }

        load();

    },[stock]);

    return {data,loading};

}