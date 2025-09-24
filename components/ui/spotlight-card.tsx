// components/ui/spotlight-card.tsx
"use client";
import React, { useRef, useState } from "react";

interface Position { x: number; y: number; }

interface SpotlightCardProps extends React.PropsWithChildren {
  className?: string;
  /** inner color (peach center) */
 spotlightColor?: string;
  spotlightMidColor?: string;
  /** where mid color begins (percent) */
  midStop?: number;   // default 30
  /** where it fades to transparent (percent) */
  fadeStop?: number;  // default 88
}

const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = "",
  spotlightColor = "rgba(244,205,191,0.45)",   // warm peach from the ref
  spotlightMidColor = "rgba(158,184,228,0.35)", // cool blue from the ref
  midStop = 30,
  fadeStop = 88
}) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove: React.MouseEventHandler<HTMLDivElement> = (e) => {
    if (!divRef.current || isFocused) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onFocus={() => { setIsFocused(true); setOpacity(0.6); }}
      onBlur={() => { setIsFocused(false); setOpacity(0); }}
      onMouseEnter={() => setOpacity(0.6)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500 ease-in-out"
        style={{
          opacity,
          // KEY CHANGES:
          // 1) ellipse farthest-side => reads like a background wash, not a hard circle
          // 2) two colors => concentrated mid hue
          background: `radial-gradient(
            circle farthest-side at ${position.x}px ${position.y}px,
            ${spotlightColor} 0%,
            ${spotlightMidColor} ${midStop}%,
            transparent ${fadeStop}%
          )`,
        }}
      />
      {children}
    </div>
  );
};

export default SpotlightCard;
