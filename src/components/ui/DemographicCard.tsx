import useAnimationController from "@/lib/animation controller/AnimationController";
import { useState } from "react";

interface DemographicCardProps {
    topText: string;
    bottomText: string;
    selected: boolean;
    onClick: () => void;
}

export default function DemographicCard({
    topText,
    bottomText,
    selected,
    onClick,
}: DemographicCardProps) {
    
    const [hovered, setHovered] = useState(false);
    const [opacity] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !selected,
        endCoords: [1],
        strength: 3,
    });

    const [opacityHover] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !hovered,
        endCoords: [0.025],
        strength: 4,
    });


    return (
        <div
            className="
                flex flex-col justify-between
                w-[12dvw] h-[12dvh]
                px-4 py-3 font-semibold
                border-t-[1.5px] border-t-black
                cursor-pointer
            "
            onMouseEnter={() => {setHovered(true)}}
            onMouseLeave={() => {setHovered(false)}}
            onClick={onClick}
            style={{
                backgroundColor: `rgba(15, 15, 15, ${selected ? 0.05 + opacity + opacityHover : hovered ? 0.05 + opacityHover : 0.05 + opacity + opacityHover })`,
                color: `rgb(${selected ? 255 : 15}, ${selected ? 255 : 15}, ${selected ? 255 : 15})`
            }}
        >
            <div>{topText}</div>
            <div>{bottomText}</div>
        </div>
    );
}