export type HoverState = "discover" | "test" | null;

export interface DiamondProps {
    hovered: HoverState;
    setHovered: (value: HoverState) => void;
    useDottedBorderBox?: boolean;
    onClick: () => void;
}