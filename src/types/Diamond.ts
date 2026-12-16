export type HoverState = "discover" | "test" | null;

export interface DiamondProps {
    hovered: HoverState;
    setHovered: (value: HoverState) => void;
    useDottedBorderBox?: boolean;
    text: string;
    color?: string;
    onClick: () => void;
}