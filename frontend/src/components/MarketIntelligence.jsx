import useNews from "../hooks/useNews";

export default function MarketIntelligence() {

  const { news, loading } = useNews();

  if (loading) {

    return (

      <div className="rounded-2xl bg-[#111827] border border-slate-800 p-6">

        <h2 className="text-xl font-bold">
          Market Intelligence
        </h2>

        <div className="flex justify-center items-center h-72">

          <p className="text-slate-400">
            Loading News...
          </p>

        </div>

      </div>

    );

  }

  return (

    <div className="rounded-2xl bg-[#111827] border border-slate-800 p-6">

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold">
            Market Intelligence
          </h2>

          <p className="text-slate-400">
            Latest Financial News
          </p>

        </div>

        <div className="text-green-400 font-semibold">
          Live
        </div>

      </div>

      <div className="space-y-4">

        {news.map((item, index) => (

          <div
            key={index}
            className="rounded-xl bg-[#0F172A] border border-slate-700 p-5 hover:border-blue-500 transition"
          >

            <div className="flex justify-between">

              <h3 className="font-semibold w-[80%]">
                {item.title}
              </h3>

              <span
                className={`text-sm font-semibold ${
                  item.sentiment === "Positive"
                    ? "text-green-400"
                    : item.sentiment === "Negative"
                    ? "text-red-400"
                    : "text-yellow-400"
                }`}
              >
                {item.sentiment}
              </span>

            </div>

            <div className="flex justify-between mt-4 text-slate-400 text-sm">

              <span>
                {item.source}
              </span>

              <span>
                {item.time}
              </span>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}