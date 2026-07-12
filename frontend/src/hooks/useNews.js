import { useEffect, useState } from "react";
import api from "../services/api";

export default function useNews(stock) {

  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function loadNews() {

      try {

        const res = await api.get(`/news/${stock}`);

        setNews(res.data);

      } catch (err) {

        console.error(err);

      } finally {

        setLoading(false);

      }

    }

    loadNews();

  }, [stock]);

  return { news, loading };

}