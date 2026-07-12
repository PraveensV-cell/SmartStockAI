import { useEffect, useState } from "react";

import api from "../services/api";

export default function useModelInfo() {

    const [modelInfo, setModelInfo] = useState(null);

    const [loading, setLoading] = useState(true);

    async function fetchModelInfo() {

        try {

            const res = await api.get("/model-info");

            setModelInfo(res.data);

        }

        catch (error) {

            console.error(error);

        }

        finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        fetchModelInfo();

    }, []);

    return {

        modelInfo,

        loading

    };

}