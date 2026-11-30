import { type ReactNode, useRef, useState } from 'react';

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  accent?: 'gold' | 'silver';
}

/**
 * Interactive 3D perspective card with cursor-driven tilt and metallic spotlight border.
 */
export function TiltCard3D({
  children,
  className = '',
  accent = 'gold',
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({
    rotateX: 0,
    rotateY: 0,
    spotX: 50,
    spotY: 50,
    hovering: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * 11;
    const rotateX = (0.5 - py) * 11;

    setStyle({
      rotateX,
      rotateY,
      spotX: px * 100,
      spotY: py * 100,
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      rotateX: 0,
      rotateY: 0,
      spotX: 50,
      spotY: 50,
      hovering: false,
    });
  };

  const glowColor =
    accent === 'gold'
      ? 'rgba(212, 175, 55, 0.22)'
      : 'rgba(226, 232, 240, 0.18)';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${style.rotateX}deg) rotateY(${style.rotateY}deg) scale3d(${style.hovering ? 1.015 : 1}, ${style.hovering ? 1.015 : 1}, 1)`,
        transition: style.hovering
          ? 'transform 120ms ease-out'
          : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative overflow-hidden rounded-2xl luxury-glass border border-white/10 ${className}`}
    >
      {/* Dynamic Metallic Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: style.hovering ? 1 : 0,
          background: `radial-gradient(420px circle at ${style.spotX}% ${style.spotY}%, ${glowColor}, transparent 65%)`,
        }}
      />
      {/* Subtle Top Metallic Specular Edge */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px ${
          accent === 'gold'
            ? 'bg-gradient-to-r from-transparent via-[#e5c158]/60 to-transparent'
            : 'bg-gradient-to-r from-transparent via-slate-300/50 to-transparent'
        }`}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
