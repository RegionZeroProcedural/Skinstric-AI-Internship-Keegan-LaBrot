"use client";

import { usePathname } from "next/navigation";
import {
    createContext,
    useContext,
    useMemo,
    useState,
    type ReactNode,
    type Dispatch,
    type SetStateAction,
} from "react";

// Skinstric's Phase Two demo returns randomized, simulated scores.
export interface AnalysisData {
    race: Record<string, number>;
    age: Record<string, number>;
    gender: Record<string, number>;
}

interface AnalysisContextValue {
    analysisData: AnalysisData | null;
    setAnalysisData: Dispatch<SetStateAction<AnalysisData | null>>;
}

const AnalysisContext = createContext<AnalysisContextValue | null>(null);

export function AnalysisProvider({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    return <AnalysisSession key={pathname === "/" ? "home" : "assessment"}>{children}</AnalysisSession>;
}

function AnalysisSession({ children }: { children: ReactNode }) {
    const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);

    const value = useMemo(() => ({
        analysisData,
        setAnalysisData,
    }), [analysisData]);

    return (
        <AnalysisContext.Provider value={value}>
            {children}
        </AnalysisContext.Provider>
    );
}

export function useAnalysis() {
    const context = useContext(AnalysisContext);

    if (!context) {
        throw new Error("useAnalysis must be used within AnalysisProvider");
    }

    return context;
}
