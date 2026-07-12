import {
    Brain,
    TrendingUp,
    TrendingDown,
    Clock
} from "lucide-react";

import usePredictionHistory from "../hooks/usePredictionHistory";

export default function PredictionHistory() {

    const {

        history,

        loading

    } = usePredictionHistory();

    if (loading) {

        return (

            <div className="rounded-2xl bg-[#111827] border border-slate-800 p-6">

                <h2 className="text-xl font-bold">

                    Prediction History

                </h2>

                <div className="flex justify-center items-center h-48">

                    <p className="text-slate-400">

                        Loading History...

                    </p>

                </div>

            </div>

        );

    }

    return (

        <div className="rounded-2xl bg-[#111827] border border-slate-800 p-6">

            <div className="flex items-center gap-3 mb-6">

                <Brain className="text-blue-400"/>

                <h2 className="text-xl font-bold">

                    Prediction History

                </h2>

            </div>

            {

                history.length === 0 ?

                (

                    <div className="text-center py-12">

                        <p className="text-slate-400">

                            No Predictions Yet

                        </p>

                    </div>

                )

                :

                (

                    <div className="space-y-4">

                        {

                            history.map((item,index)=>(

                                <div

                                    key={index}

                                    className="bg-[#0F172A] rounded-xl border border-slate-700 p-5"

                                >

                                    <div className="flex justify-between items-center">

                                        <div>

                                            <h3 className="font-bold text-lg">

                                                {item.symbol}

                                            </h3>

                                            <p className="text-slate-400 text-sm mt-1">

                                                {item.model}

                                            </p>

                                        </div>

                                        <span

                                            className={`px-3 py-1 rounded-full text-sm font-semibold

                                            ${

                                                item.signal==="BUY"

                                                ?

                                                "bg-green-500/20 text-green-400"

                                                :

                                                item.signal==="SELL"

                                                ?

                                                "bg-red-500/20 text-red-400"

                                                :

                                                "bg-yellow-500/20 text-yellow-400"

                                            }`}

                                        >

                                            {item.signal}

                                        </span>

                                    </div>

                                    <div className="grid grid-cols-2 gap-4 mt-5">

                                        <div>

                                            <p className="text-slate-400 text-sm">

                                                Predicted Price

                                            </p>

                                            <h3 className="text-2xl font-bold text-green-400">

                                                ₹{item.predicted_price}

                                            </h3>

                                        </div>

                                        <div>

                                            <p className="text-slate-400 text-sm">

                                                Confidence

                                            </p>

                                            <h3 className="text-2xl font-bold">

                                                {item.confidence}%

                                            </h3>

                                        </div>

                                    </div>

                                    <div className="flex justify-between mt-6">

                                        <div className="flex items-center gap-2 text-slate-400">

                                            {

                                                item.signal==="BUY"

                                                ?

                                                <TrendingUp size={18}/>

                                                :

                                                <TrendingDown size={18}/>

                                            }

                                            <span>

                                                {item.signal}

                                            </span>

                                        </div>

                                        <div className="flex items-center gap-2 text-slate-400">

                                            <Clock size={18}/>

                                            <span>

                                                {

                                                    item.prediction_time

                                                }

                                            </span>

                                        </div>

                                    </div>

                                </div>

                            ))

                        }

                    </div>

                )

            }

        </div>

    );

}