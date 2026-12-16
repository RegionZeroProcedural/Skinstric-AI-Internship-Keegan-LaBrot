import ConfidenceCircle from "./ConfidenceCircle"

interface DemographicsPanelProps {
    selectedPrediction: string;
    selectedPercentage: number;
}

export default function DemographicsPanel({selectedPrediction, selectedPercentage}: DemographicsPanelProps) {
    return (
        <div className="w-[55dvw] h-[55dvh] bg-gray-100" >
                                        <div className="prediction-summary flex flex-row justify-between w-full h-full px-5 py-6 font-semibold text-[36px] text-gray-800 border-t-[1.5px] border-black">
                                            <div>
                                                {selectedPrediction}
                                            </div>
                                            <div className="self-end flex flex-row gap-1 h-[36dvh] w-[36dvh] items-center justify-center">
                                                <ConfidenceCircle
                                                    percentage={selectedPercentage}
                                                    size={300}
                                                    strokeWidth={5}
                                                />
                                                <div>
                                                    {selectedPercentage}
                                                </div>
                                                <div className="scale-x-[0.8] text-[26px] translate-y-[-7px]">
                                                    %
                                                </div>
                                            </div>
                                        </div>
                                    </div>
    )
}
