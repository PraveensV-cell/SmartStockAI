import { Brain, TrendingUp, ShieldCheck, Clock } from "lucide-react";
import { motion } from "framer-motion";

import useRecommendation from "../hooks/useRecommendation";
import usePrediction from "../hooks/usePrediction";
import useLiveMarket from "../hooks/useLiveMarket";

import { useStock } from "../context/StockContext";

export default function PredictionCard() {

    const { selectedStock } = useStock();

    const {
        prediction,
        loading
    } = usePrediction(selectedStock);

    const {
        data: recommendation,
        loading: recommendationLoading
    } = useRecommendation(selectedStock);

    const {
        marketData,
        loading: marketLoading,
        error: marketError
    } = useLiveMarket(selectedStock);

    if (
        loading ||
        recommendationLoading ||
        !prediction ||
        !recommendation
    ) {

        return (

            <div className="rounded-2xl bg-[#111827] border border-slate-800 h-[82vh] flex justify-center items-center">

                <div className="text-center">

                    <div className="w-12 h-12 rounded-full border-4 border-blue-500 border-t-transparent animate-spin mx-auto"></div>

                    <p className="text-slate-400 mt-5">

                        Loading AI Prediction...

                    </p>

                </div>

            </div>

        );

    }

    const expectedDifference =
        marketData
            ? (
                prediction.predicted_price -
                marketData.price
            ).toFixed(2)
            : 0;

    const expectedPositive =
        Number(expectedDifference) >= 0;

    return (

        <motion.div

            initial={{ opacity: 0, x: 20 }}

            animate={{ opacity: 1, x: 0 }}

            transition={{ duration: 0.4 }}

            className="rounded-2xl bg-[#111827] border border-slate-800 p-6"

        >

            {/* HEADER */}

            <div className="flex justify-between items-start">

                <div className="flex items-center gap-3">

                    <Brain className="text-blue-400" />

                    <div>

                        <h2 className="text-xl font-bold">

                            AI Prediction

                        </h2>

                        <p className="text-slate-400 text-sm">

                            {selectedStock}

                        </p>

                    </div>

                </div>

                <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-semibold">

                    LIVE

                </span>

            </div>

            {/* LIVE MARKET */}

            <div className="mt-8 rounded-xl bg-[#0F172A] p-5">

                <p className="text-slate-400">

                    Current Market Price

                </p>

                {

                    marketLoading ?

                        (

                            <p className="mt-4 text-slate-400">

                                Fetching Live Market...

                            </p>

                        )

                        :

                        marketError ?

                            (

                                <div className="mt-4 rounded-lg border border-red-500 bg-red-900/20 p-4">

                                    <p className="text-red-400 font-semibold">

                                        Unable to fetch market data.

                                    </p>

                                </div>

                            )

                            :

                            (

                                <>

                                    <h2 className="text-4xl font-bold mt-3">

                                        ₹{marketData?.price}

                                    </h2>

                                    <div className="mt-3">

                                        {

                                            marketData?.change >= 0 ?

                                                (

                                                    <span className="text-green-400 font-semibold">

                                                        ▲ +{marketData?.change}

                                                        {"  "}

                                                        ({marketData?.change_percent}%)

                                                    </span>

                                                )

                                                :

                                                (

                                                    <span className="text-red-400 font-semibold">

                                                        ▼ {marketData?.change}

                                                        {"  "}

                                                        ({marketData?.change_percent}%)

                                                    </span>

                                                )

                                        }

                                    </div>

                                    <div className="flex justify-between mt-5 text-sm">

                                        <span>

                                            {

                                                marketData?.market_status === "OPEN"

                                                    ?

                                                    "🟢 Market Open"

                                                    :

                                                    "🔴 Market Closed"

                                            }

                                        </span>

                                        <span className="text-slate-400">

                                            {

                                                marketData?.last_updated ??

                                                "Just Now"

                                            }

                                        </span>

                                    </div>

                                </>

                            )

                }

            </div>

            {/* PREDICTED PRICE */}

            <div className="mt-8">

                <p className="text-slate-400">

                    Predicted Tomorrow Price

                </p>

                <h1 className="text-5xl font-bold text-green-400 mt-2">

                    ₹{prediction.predicted_price}

                </h1>

            </div>

            {/* EXPECTED DIFFERENCE */}

            <div className="mt-6 rounded-xl bg-[#0F172A] p-4">

                <div className="flex justify-between items-center">

                    <span>

                        Expected Difference

                    </span>

                    <span

                        className={`font-bold ${

                            expectedPositive

                                ?

                                "text-green-400"

                                :

                                "text-red-400"

                        }`}

                    >

                        {

                            expectedPositive

                                ?

                                `+₹${expectedDifference}`

                                :

                                `₹${expectedDifference}`

                        }

                    </span>

                </div>

            </div>


                        {/* RECOMMENDATION */}

            <div className="mt-8 rounded-xl bg-[#0F172A] p-5">

                <div className="flex justify-between items-center">

                    <span className="text-slate-300">

                        Recommendation

                    </span>

                    <span

                        className={`font-bold text-lg ${

                            recommendation.recommendation === "BUY"

                                ? "text-green-400"

                                : recommendation.recommendation === "SELL"

                                ? "text-red-400"

                                : "text-yellow-400"

                        }`}

                    >

                        {recommendation.recommendation}

                    </span>

                </div>

                <div className="flex justify-between mt-5">

                    <span className="text-slate-400">

                        AI Score

                    </span>

                    <span className="text-blue-400 font-semibold">

                        {recommendation.score}/100

                    </span>

                </div>

            </div>


            {/* CONFIDENCE */}

            <div className="mt-8">

                <div className="flex justify-between mb-2">

                    <span>

                        Prediction Confidence

                    </span>

                    <span className="font-semibold">

                        {prediction.confidence}%

                    </span>

                </div>

                <div className="w-full bg-slate-700 rounded-full h-3">

                    <motion.div

                        initial={{ width: 0 }}

                        animate={{

                            width: `${prediction.confidence}%`

                        }}

                        transition={{ duration: 1 }}

                        className="bg-green-500 h-3 rounded-full"

                    />

                </div>

            </div>


            {/* RISK & UPDATED */}

            <div className="mt-8 space-y-4">

                <div className="flex justify-between">

                    <div className="flex items-center gap-2">

                        <ShieldCheck

                            size={18}

                            className="text-green-400"

                        />

                        <span>

                            Risk Level

                        </span>

                    </div>

                    <span

                        className={

                            recommendation.risk === "LOW"

                                ? "text-green-400"

                                : recommendation.risk === "MEDIUM"

                                ? "text-yellow-400"

                                : "text-red-400"

                        }

                    >

                        {recommendation.risk}

                    </span>

                </div>

                <div className="flex justify-between">

                    <div className="flex items-center gap-2">

                        <Clock

                            size={18}

                            className="text-blue-400"

                        />

                        <span>

                            Last Updated

                        </span>

                    </div>

                    <span className="text-slate-400">

                        {

                            marketData?.last_updated ??

                            "Just Now"

                        }

                    </span>

                </div>

            </div>


            {/* AI ANALYSIS */}

            <div className="mt-8">

                <h3 className="font-semibold mb-4">

                    AI Analysis

                </h3>

                <div className="space-y-3">

                    {

                        recommendation.reasons.map(

                            (reason, index) => (

                                <motion.div

                                    key={index}

                                    initial={{

                                        opacity: 0,

                                        x: -10

                                    }}

                                    animate={{

                                        opacity: 1,

                                        x: 0

                                    }}

                                    transition={{

                                        delay: index * 0.15

                                    }}

                                    className="rounded-lg bg-[#0F172A] px-4 py-3 text-sm text-slate-300"

                                >

                                    • {reason}

                                </motion.div>

                            )

                        )

                    }

                </div>

            </div>


            {/* AI ENGINE */}

            <div className="mt-10 flex justify-center">

                <motion.div

                    whileHover={{

                        scale: 1.03

                    }}

                    className="bg-[#0F172A] rounded-xl px-6 py-4 flex items-center gap-3"

                >

                    <TrendingUp

                        className="text-green-400"

                    />

                    <span className="font-semibold">

                        AI Engine Active

                    </span>

                </motion.div>

            </div>


            {/* FOOTER */}

            <div className="mt-8 pt-6 border-t border-slate-700 text-center text-xs text-slate-500">

                Powered by <span className="text-blue-400">

                    SmartStockAI

                </span>

                {" • "}

                {prediction.model}

                {" • "}

                Live Market Intelligence

            </div>

        </motion.div>

    );

}