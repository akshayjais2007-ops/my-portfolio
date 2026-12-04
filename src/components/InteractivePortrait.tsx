import { useEffect, useRef, useState } from 'react';

interface EyeOffset {
  x: number;
  y: number;
}

/**
 * Interactive happy 3D portrait whose eyes smoothly track the user's cursor
 * behind the sculpted eyelid cutout layer, with occasional natural blinking.
 */
export function InteractivePortrait() {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<EyeOffset>({ x: 0, y: 0 });
  const currentRef = useRef<EyeOffset>({ x: 0, y: 0 });
  const [eyeOffset, setEyeOffset] = useState<EyeOffset>({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);

  // Track cursor relative to the portrait's eyes
  useEffect(() => {
    const MAX_X = 36; // in 1450x1570 SVG space
    const MAX_Y = 24;

    let rafId = 0;

    const tick = () => {
      const cur = currentRef.current;
      const tgt = targetRef.current;
      const nextX = cur.x + (tgt.x - cur.x) * 0.2;
      const nextY = cur.y + (tgt.y - cur.y) * 0.2;

      if (
        Math.abs(tgt.x - nextX) > 0.05 ||
        Math.abs(tgt.y - nextY) > 0.05
      ) {
        currentRef.current = { x: nextX, y: nextY };
        setEyeOffset({ x: nextX, y: nextY });
        rafId = requestAnimationFrame(tick);
      } else {
        currentRef.current = tgt;
        setEyeOffset(tgt);
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const node = containerRef.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      // Eyes sit around 55% X and 65% Y of the portrait frame
      const eyesCenterX = rect.left + rect.width * 0.55;
      const eyesCenterY = rect.top + rect.height * 0.65;

      const dx = e.clientX - eyesCenterX;
      const dy = e.clientY - eyesCenterY;
      const dist = Math.hypot(dx, dy);

      if (dist < 1) {
        targetRef.current = { x: 0, y: 0 };
        scheduleTick();
        return;
      }

      // Smooth asymptotic saturation so nearby movement is responsive
      const intensity = Math.min(1, dist / 260);
      const nx = (dx / dist) * intensity;
      const ny = (dy / dist) * intensity;

      targetRef.current = {
        x: nx * MAX_X,
        y: ny * MAX_Y,
      };
      scheduleTick();
    };

    const handleReset = () => {
      targetRef.current = { x: 0, y: 0 };
      scheduleTick();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleReset);
    window.addEventListener('blur', handleReset);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleReset);
      window.removeEventListener('blur', handleReset);
    };
  }, []);

  // Occasional natural blink
  useEffect(() => {
    let blinkTimer: number;
    let openTimer: number;

    const scheduleBlink = () => {
      const delay = 3600 + Math.random() * 2600;
      blinkTimer = window.setTimeout(() => {
        setIsBlinking(true);
        openTimer = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 140);
      }, delay);
    };

    scheduleBlink();
    return () => {
      clearTimeout(blinkTimer);
      clearTimeout(openTimer);
    };
  }, []);

  const irisTransform = `translate(${eyeOffset.x.toFixed(2)}, ${eyeOffset.y.toFixed(2)})`;

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[1450/1570] select-none"
    >
      {/* Layer 0: Shaded Sclera + Mouse-Tracking 3D Irises behind the eye cutouts */}
      <svg
        viewBox="0 0 1450 1570"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          {/* Warm 3D shaded sclera with top eyelid ambient shadow */}
          <linearGradient id="scleraShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9C8479" />
            <stop offset="18%" stopColor="#DDD2CC" />
            <stop offset="50%" stopColor="#F4ECE8" />
            <stop offset="88%" stopColor="#E6DAD4" />
            <stop offset="100%" stopColor="#BFAEA6" />
          </linearGradient>

          {/* 3D brown iris radial gradient */}
          <radialGradient id="irisGrad" cx="48%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#5D331B" />
            <stop offset="52%" stopColor="#46220E" />
            <stop offset="82%" stopColor="#2A1207" />
            <stop offset="100%" stopColor="#140703" />
          </radialGradient>

          {/* Eyelid blink skin gradient */}
          <linearGradient id="blinkLid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B87A62" />
            <stop offset="70%" stopColor="#D1957A" />
            <stop offset="100%" stopColor="#1A0E0A" />
          </linearGradient>

          <clipPath id="leftEyeClip">
            <ellipse cx="606" cy="1028" rx="116" ry="92" />
          </clipPath>
          <clipPath id="rightEyeClip">
            <ellipse cx="989" cy="1028" rx="116" ry="92" />
          </clipPath>
        </defs>

        {/* Left Eyeball */}
        <g clipPath="url(#leftEyeClip)">
          <rect
            x="485"
            y="925"
            width="245"
            height="205"
            fill="url(#scleraShade)"
          />
          <g transform={irisTransform}>
            <circle cx="606" cy="1024" r="76" fill="url(#irisGrad)" />
            <circle
              cx="606"
              cy="1024"
              r="60"
              fill="none"
              stroke="#7A4626"
              strokeOpacity="0.35"
              strokeWidth="6"
              strokeDasharray="3 7"
            />
            <circle cx="606" cy="1024" r="35" fill="#0A0402" />
            {/* Dual specular catchlights */}
            <ellipse
              cx="634"
              cy="995"
              rx="14"
              ry="11"
              transform="rotate(-25 634 995)"
              fill="#FFFFFF"
              fillOpacity="0.96"
            />
            <circle cx="619" cy="1014" r="4.5" fill="#FFFFFF" fillOpacity="0.82" />
          </g>
          {/* Blink eyelid */}
          <rect
            x="485"
            y="925"
            width="245"
            height={isBlinking ? 205 : 0}
            fill="url(#blinkLid)"
            style={{ transition: 'height 90ms ease-in-out' }}
          />
        </g>

        {/* Right Eyeball */}
        <g clipPath="url(#rightEyeClip)">
          <rect
            x="865"
            y="925"
            width="245"
            height="205"
            fill="url(#scleraShade)"
          />
          <g transform={irisTransform}>
            <circle cx="989" cy="1024" r="76" fill="url(#irisGrad)" />
            <circle
              cx="989"
              cy="1024"
              r="60"
              fill="none"
              stroke="#7A4626"
              strokeOpacity="0.35"
              strokeWidth="6"
              strokeDasharray="3 7"
            />
            <circle cx="989" cy="1024" r="35" fill="#0A0402" />
            <ellipse
              cx="1017"
              cy="995"
              rx="14"
              ry="11"
              transform="rotate(-25 1017 995)"
              fill="#FFFFFF"
              fillOpacity="0.96"
            />
            <circle cx="1002" cy="1014" r="4.5" fill="#FFFFFF" fillOpacity="0.82" />
          </g>
          {/* Blink eyelid */}
          <rect
            x="865"
            y="925"
            width="245"
            height={isBlinking ? 205 : 0}
            fill="url(#blinkLid)"
            style={{ transition: 'height 90ms ease-in-out' }}
          />
        </g>
      </svg>

      {/* Layer 1: Happy 3D Face Cutout Foreground */}
      <img
        src="/assets/akshay-happy-portrait.png"
        alt="Akshay Happy 3D Creator Portrait"
        className="relative z-10 w-full h-full object-contain block"
        draggable={false}
      />
    </div>
  );
}
