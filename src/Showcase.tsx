import { motion, useScroll } from "framer-motion";
export function Progress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden
      className="reading"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

export function Aurora() {
  return (
    <div className="aurora" aria-hidden>
      <svg viewBox="0 0 1440 800" preserveAspectRatio="none">
        <defs>
          <linearGradient id="tide">
            <stop stopColor="#778aff" />
            <stop offset=".32" stopColor="#405cff" />
            <stop offset=".62" stopColor="#8d59ff" />
            <stop offset=".84" stopColor="#df8cff" />
            <stop offset="1" stopColor="#649dff" />
          </linearGradient>
        </defs>
        {[0, 1].map((layer) => (
          <g className={"ribbon ribbon" + layer} key={layer}>
            {Array.from({ length: 40 }, (_, i) => (
              <path
                key={i}
                fill="none"
                stroke="url(#tide)"
                strokeWidth={i % 8 === 0 ? 1.35 : 0.65}
                opacity={0.08 + 0.38 * Math.sin((i / 40) * Math.PI)}
                d={
                  layer === 0
                    ? `M-100 ${525 + i * 6} C350 ${960 - i * 7} 610 ${510 + i * 7} 890 ${530 + i * 2} S1320 ${240 + i * 8} 1550 ${125 + i * 6}`
                    : `M-100 ${680 - i * 3} C450 ${390 + i * 6} 720 ${945 - i * 10} 1040 ${410 + i * 4} S1350 ${485 - i * 6} 1580 ${248 + i * 4}`
                }
              />
            ))}
          </g>
        ))}
        {Array.from({ length: 128 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 421) % 1440}
            cy={(i * i * 127) % 790}
            r={i % 8 === 0 ? 1.6 : 0.8}
            opacity={0.12 + (i % 5) * 0.09}
            fill="#ddd6ff"
          />
        ))}
      </svg>
    </div>
  );
}
