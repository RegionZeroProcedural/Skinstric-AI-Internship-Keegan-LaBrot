"use client";

import {
    createContext,
    useContext,
    useState,
    type ReactNode,
    type Dispatch,
    type SetStateAction,
} from "react";

interface LayoutContextProps {
    isTransitioning: boolean;
    setIsTransitioning: Dispatch<SetStateAction<boolean>>;
    pageTitle: string;
    setPageTitle: Dispatch<SetStateAction<string>>;
}

const LayoutContext = createContext<LayoutContextProps | null>(null);

export function LayoutProvider({ children }: { children: ReactNode }) {
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [pageTitle, setPageTitle] = useState("INTRO");

    return (
        <LayoutContext.Provider
            value={{
                isTransitioning,
                setIsTransitioning,
                pageTitle,
                setPageTitle,
            }}
        >
            {children}
        </LayoutContext.Provider>
    );
}

export function useLayout() {
    const context = useContext(LayoutContext);

    if (!context) {
        throw new Error("useLayout must be used within LayoutProvider");
    }

    return context;
}