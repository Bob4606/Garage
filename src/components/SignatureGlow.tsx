import { useRef } from "react";

interface Props { children: React.ReactNode }

// Signature moment: responsive light field following pointer, respects reduced motion
const SignatureGlow = ({ children }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty('--glow-x', `${x}%`);
    el.style.setProperty('--glow-y', `${y}%`);
  };

  return (
    <div ref={containerRef} onMouseMove={onMove}>
      {children}
    </div>
  );
};

export default SignatureGlow;
