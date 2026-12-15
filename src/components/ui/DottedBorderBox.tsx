"use client";

import {
    useEffect,
    useMemo,
    useRef,
    useState,
    type ReactNode,
} from "react";

interface DottedBorderBoxProps {
    children?: ReactNode;
    className?: string;
    spacing?: number;
    dotSize?: number;
    color?: string;
    radius?: number;
    useDisplayHeight?: boolean;
    width?: number;
    height?: number;
    scale?: number;
    style?: React.CSSProperties;
}

interface Point {
    x: number;
    y: number;
}

interface Dimensions {
    width: number;
    height: number;
}

function calculateDots(
    dimensions: Dimensions,
    spacing: number,
    dotSize: number,
    radius: number
): Point[] {
    const inset = dotSize / 2;

    const width = dimensions.width - dotSize;
    const height = dimensions.height - dotSize;

    if (
        width <= 0 ||
        height <= 0 ||
        spacing <= 0 ||
        dotSize <= 0 ||
        !Number.isFinite(spacing) ||
        !Number.isFinite(dotSize) ||
        !Number.isFinite(radius)
    ) {
        return [];
    }

    const r = Math.min(
        Math.max(0, radius - inset),
        width / 2,
        height / 2
    );

    const corners: Point[] = [
        { x: inset + r, y: inset + r },
        { x: inset + width - r, y: inset + r },
        { x: inset + width - r, y: inset + height - r },
        { x: inset + r, y: inset + height - r },
    ];

    const positions: Point[] = [];

    const halfArc = Math.PI * r / 4;

    for (let i = 0; i < 4; i++) {
        const start = corners[i];
        const end = corners[(i + 1) % 4];

        const startAngle = -3 * Math.PI / 4 + i * Math.PI / 2;
        const tangentAngle = startAngle + Math.PI / 4;

        const straightLength = Math.hypot(
            end.x - start.x,
            end.y - start.y
        );

        const segmentLength = straightLength + 2 * halfArc;

        const intervals = Math.max(
            1,
            Math.round(segmentLength / spacing)
        );

        for (let j = 0; j < intervals; j++) {
            const distance = j * segmentLength / intervals;

            // Second half of the starting corner
            if (r > 0 && distance < halfArc) {
                const angle = startAngle + distance / r;

                positions.push({
                    x: start.x + Math.cos(angle) * r,
                    y: start.y + Math.sin(angle) * r,
                });
            }

            // Straight edge
            else if (distance < halfArc + straightLength) {
                const t = (distance - halfArc) / straightLength;

                positions.push({
                    x: start.x + (end.x - start.x) * t
                        + Math.cos(tangentAngle) * r,

                    y: start.y + (end.y - start.y) * t
                        + Math.sin(tangentAngle) * r,
                });
            }

            // First half of the next corner
            else if (r > 0) {
                const angle = tangentAngle
                    + (distance - halfArc - straightLength) / r;

                positions.push({
                    x: end.x + Math.cos(angle) * r,
                    y: end.y + Math.sin(angle) * r,
                });
            }
        }
    }

    return positions;
}

export default function DottedBorderBox({
    children,
    className = "",
    spacing = 14,
    dotSize = 3,
    color = "currentColor",
    radius = 16,
    useDisplayHeight = false,
    width,
    height,
    scale = 1,
    style
}: DottedBorderBoxProps) {

    const boxRef = useRef<HTMLDivElement>(null);

    const [dimensions, setDimensions] = useState<Dimensions>({
        width: 0,
        height: 0,
    });

    // Observe the actual container dimensions
    useEffect(() => {
        const box = boxRef.current;

        if (!box) return;

        const observer = new ResizeObserver(() => {
            const width = box.clientWidth;
            const height = box.clientHeight;

            setDimensions((previous) => {
                if (
                    previous.width === width &&
                    previous.height === height
                ) {
                    return previous;
                }

                return { width, height };
            });
        });

        observer.observe(box);

        return () => observer.disconnect();
    }, []);

    // Recalculate geometry only when necessary
    const dots = useMemo(
        () => calculateDots(
            dimensions,
            spacing,
            dotSize,
            radius
        ),
        [dimensions, spacing, dotSize, radius]
    );

    function resolveDimension(value?: number): string | undefined {
        if (value === undefined) return undefined;

        if (useDisplayHeight) {
            if (value < 0 || value > 1) {
                throw new RangeError(
                    "Display-relative dimensions must be between 0 and 1."
                );
            }

            return `${value * 100}vh`;
        }

        return `${value}px`;
    }

    return (
        <div
            ref={boxRef}
            className={`relative ${className}`}
            style={{
                width: resolveDimension(width),
                height: resolveDimension(height),
                scale: scale,
                transformOrigin: "center",
                ...style
            }}
        >
            {children}

            <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
            >
                {dots.map((dot, index) => (
                    <circle
                        key={index}
                        cx={dot.x}
                        cy={dot.y}
                        r={dotSize / 2}
                        fill={color}
                    />
                ))}
            </svg>
        </div>
    );
}