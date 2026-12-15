"use client";

import { useAnalysis } from "@/context/AnalysisContext";

export default function AnalysisPage() {
    const { analysisData } = useAnalysis();

    return (
        <main className="relative min-h-dvh w-full grid place-items-center font-roobert">
            {analysisData ? (
                <div>ANALYSIS COMPLETE</div>
            ) : (
                <div>NO ANALYSIS DATA AVAILABLE</div>
            )}
        </main>
    );
}