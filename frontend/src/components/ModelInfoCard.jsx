import {

    Cpu,

    Calendar,

    CheckCircle

} from "lucide-react";

import useModelInfo from "../hooks/useModelInfo";

export default function ModelInfoCard() {

    const {

        modelInfo,

        loading

    } = useModelInfo();

    if (loading) {

        return (

            <div className="rounded-2xl bg-[#111827] border border-slate-800 p-6">

                Loading Model Information...

            </div>

        );

    }

    if (!modelInfo || modelInfo.error) {

        return (

            <div className="rounded-2xl bg-[#111827] border border-red-700 p-6">

                Metadata Not Found

            </div>

        );

    }

    return (

        <div className="rounded-2xl bg-[#111827] border border-slate-800 p-6">

            <div className="flex items-center gap-3">

                <Cpu className="text-blue-400"/>

                <h2 className="text-xl font-bold">

                    AI Model

                </h2>

            </div>

            <div className="mt-6 space-y-4">

                <div>

                    <p className="text-slate-400">

                        Active Model

                    </p>

                    <h3 className="font-bold text-lg">

                        {modelInfo.best_model}

                    </h3>

                </div>

                <div>

                    <p className="text-slate-400">

                        Version

                    </p>

                    <h3>

                        {modelInfo.version}

                    </h3>

                </div>

                <div className="flex items-center gap-2">

                    <Calendar

                        size={18}

                        className="text-blue-400"

                    />

                    <span>

                        {modelInfo.training_date}

                    </span>

                </div>

                <div className="flex items-center gap-2">

                    <CheckCircle

                        size={18}

                        className="text-green-400"

                    />

                    <span>

                        Active

                    </span>

                </div>

            </div>

            <div className="mt-6">

                <h3 className="font-semibold mb-3">

                    Performance

                </h3>

                {

                    modelInfo.metrics?.slice(0,1).map(

                        (metric,index)=>(

                            <div

                                key={index}

                                className="space-y-2"

                            >

                                <div className="flex justify-between">

                                    <span>RMSE</span>

                                    <span>

                                        {metric.RMSE}

                                    </span>

                                </div>

                                <div className="flex justify-between">

                                    <span>MAE</span>

                                    <span>

                                        {metric.MAE}

                                    </span>

                                </div>

                                <div className="flex justify-between">

                                    <span>R²</span>

                                    <span>

                                        {metric.R2}

                                    </span>

                                </div>

                            </div>

                        )

                    )

                }

            </div>

        </div>

    );

}