import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Ticket,
  Webhook,
  Database,
  Layers,
  RefreshCcw,
  ArrowRight,
  Terminal,
  ChevronLeft,
} from "lucide-react";
import { scenarios } from "./data/lab";
import "./lab.css";

const icons = [Ticket, Webhook, Database, Layers];
const colors = ["#b29aff", "#f9a8d4", "#63e2bf", "#81caff"];
export default function Lab() {
  const [selected, choose] = useState(0);
  const [step, go] = useState(0);
  const reduced = useReducedMotion();
  const demo = scenarios[selected],
    current = demo.steps[step],
    last = step === demo.steps.length - 1;
  return (
    <div
      className="lab"
      style={{ "--tone": colors[selected] } as CSSProperties}
    >
      <h2>Backend engineering lab</h2>
      <p>
        Step through four browser simulations. Each uses sample data and a
        simulated clock.
      </p>
      <div
        role="group"
        aria-label="Choose a simulation"
        className="experiments"
      >
        {scenarios.map(({ label }, i) => {
          const Icon = icons[i];
          return (
            <button
              key={label}
              aria-pressed={selected === i}
              onClick={() => {
                if (i !== selected) {
                  choose(i);
                  go(0);
                }
              }}
            >
              <Icon aria-hidden size={19} />
              {label}
            </button>
          );
        })}
      </div>
      <div className="demo glass">
        <div>
          <small>Simulation 0{selected + 1} / 04</small>
          <h3>{demo.title}</h3>
          <p>{demo.intro}</p>
          <div className="demoControls">
            <button
              className="btn primary"
              onClick={() => go(last ? 0 : step + 1)}
            >
              {current.next}
              {last ? <RefreshCcw /> : <ArrowRight />}
            </button>
            <button
              className="round"
              aria-label="Previous step"
              disabled={!step}
              onClick={() => go(step - 1)}
            >
              <ChevronLeft size={18} />
            </button>
          </div>
        </div>
        <div className="race">
          <div className="trace">
            {demo.lanes.map((lane, i) => (
              <div key={lane}>
                <span>{lane}</span>
                <motion.b
                  key={current.nodes[i]}
                  initial={reduced || !step ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {current.nodes[i]}
                </motion.b>
              </div>
            ))}
          </div>
          <div className="stepMeter" aria-hidden>
            {demo.steps.map((s, i) => (
              <span key={s.title} className={i <= step ? "filled" : ""} />
            ))}
          </div>
          <div aria-live="polite" aria-atomic="true">
            <span className="position">
              Step {step + 1} of {demo.steps.length}
            </span>
            <h4>{current.title}</h4>
            <p>{current.detail}</p>
          </div>
          <div className="console">
            <div>
              <Terminal size={16} />
              Event log
            </div>
            <ol start={Math.max(1, step - 1)}>
              {demo.steps.slice(Math.max(0, step - 2), step + 1).map((s) => (
                <li key={s.log}>{s.log}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
