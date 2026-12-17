import { useState } from "react";
import { motion, useScroll, useReducedMotion } from "framer-motion";
import {
  Ticket,
  RefreshCcw,
  ArrowRight,
  LockKeyhole,
  Check,
  Clock3,
} from "lucide-react";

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

const steps = [
  [
    "Two requests, one ticket",
    "Both customers see the last ticket. What happens when they try to book at the same time?",
    "Ready",
    "Ready",
    "Available",
    "Start both requests",
  ],
  [
    "The first request locks the row",
    "Request A starts a transaction and locks the inventory row. Request B waits for the same lock before reading availability.",
    "Holding lock",
    "Waiting",
    "Locked",
    "Confirm booking A",
  ],
  [
    "The transaction commits",
    "Request A reduces the remaining quantity to zero and commits. The database releases the lock, so B can check the updated quantity.",
    "Booked",
    "Checking",
    "Sold out",
    "Check booking B",
  ],
  [
    "One ticket, one booking",
    "Request B sees zero remaining and exits without creating a second booking. The database enforces the order even when requests arrive together.",
    "Booked",
    "Sold out",
    "Sold out",
    "Replay demo",
  ],
];
export function BookingDemo() {
  const [index, set] = useState(0);
  const [title, text, a, b, stock, next] = steps[index];
  const reduced = useReducedMotion();
  return (
    <div className="demo glass">
      <div>
        <small>KraftMyEvent · Interactive demo</small>
        <h3>Who gets the last ticket?</h3>
        <p>
          I used MySQL transactions and row-level locks to prevent overselling.
          Walk through a simplified booking race.
        </p>
        <div className="demoControls">
          <button
            className="btn primary"
            onClick={() => set((index + 1) % steps.length)}
          >
            {next}
            {index === 3 ? <RefreshCcw /> : <ArrowRight />}
          </button>
          <span>0{index + 1} / 04</span>
        </div>
      </div>
      <div className="race">
        <div className="diagram">
          {[a, b].map((s, i) => (
            <div
              key={i}
              className={"request " + (s === "Booked" ? "success" : "")}
            >
              {s === "Waiting" ? (
                <Clock3 />
              ) : s === "Booked" ? (
                <Check />
              ) : (
                <Ticket />
              )}
              <span>
                Request {i ? "B" : "A"}
                <b>{s}</b>
              </span>
            </div>
          ))}
          <div className="inventory">
            <LockKeyhole />
            <span>
              MySQL<b>{stock}</b>
            </span>
          </div>
        </div>
        <div aria-live="polite">
          <motion.div
            key={index}
            initial={reduced ? false : { y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <h4>{title}</h4>
            <p>{text}</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
