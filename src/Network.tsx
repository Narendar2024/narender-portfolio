import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";
import {
  Cloud,
  Database,
  Server,
  Layers3,
  CodeXml,
  ShieldCheck,
} from "lucide-react";
const Scene = lazy(() => import("./Scene"));
class Boundary extends Component<{ children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
const nodes = [
  [142, 125, 78],
  [463, 87, 84],
  [558, 280, 74],
  [438, 460, 85],
  [133, 409, 90],
  [52, 260, 54],
];
const icons = [Server, Cloud, ShieldCheck, Layers3, Database, CodeXml];
const services = [
  ["REST APIs", "Node.js · NestJS · Express"],
  ["Deployment", "AWS · DigitalOcean · Docker"],
  ["Access control", "JWT · RBAC · OTP"],
  ["Background jobs", "BullMQ · Redis · SQS"],
  ["Data storage", "PostgreSQL · MySQL · Neon"],
  ["Admin consoles", "Next.js · React · TypeScript"],
];
const hex =
  "M 286 159 Q 300 151 314 159 L 389 202 Q 401 209 401 224 L 401 311 Q 401 326 388 334 L 314 377 Q 300 385 286 377 L 212 334 Q 199 326 199 311 L 199 224 Q 199 209 211 202 Z";
export default function Network() {
  const [mounted, mount] = useState(false);
  useEffect(() => mount(true), []);
  const [interactive, enable] = useState(false);
  const [selected, select] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null),
    reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const container = ref.current!.parentElement!;
    const activate = () => enable(true);
    container.addEventListener("pointerover", activate, { once: true });
    container.addEventListener("focusin", activate, { once: true });
    function move(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      ref.current!.style.setProperty(
        "--x",
        (e.clientX / innerWidth - 0.5) * 22 + "px",
      );
      ref.current!.style.setProperty(
        "--y",
        (e.clientY / innerHeight - 0.5) * 18 + "px",
      );
    }
    function scroll() {
      ref.current!.style.setProperty(
        "--scroll",
        Math.min(scrollY, 900) * 0.05 + "px",
      );
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", scroll);
    return () => {
      container.removeEventListener("pointerover", activate);
      container.removeEventListener("focusin", activate);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
    };
  }, [reduced]);
  return (
    <div
      className="network"
      ref={ref}
      role="group"
      aria-label="Explore the backend stack"
    >
      <svg viewBox="0 0 600 540" className="wires" aria-hidden>
        <defs>
          <linearGradient id="edge" x2=".8" y2="1">
            <stop stopColor="white" />
            <stop offset=".28" stopColor="#997aff" />
            <stop offset=".55" stopColor="#5235b4" />
            <stop offset=".81" stopColor="#cabaff" />
            <stop offset="1" stopColor="#826aff" />
          </linearGradient>
          <linearGradient id="face" x2=".38" y2="1">
            <stop stopColor="#ab93ff" />
            <stop offset=".32" stopColor="#7149dc" />
            <stop offset=".7" stopColor="#301c77" />
            <stop offset="1" stopColor="#6842e7" />
          </linearGradient>
          <radialGradient id="in">
            <stop stopColor="#633af3" />
            <stop offset=".78" stopColor="#432092" />
            <stop offset="1" stopColor="#865bfd" />
          </radialGradient>
        </defs>
        {Array.from({ length: 135 }, (_, i) => (
          <circle
            key={i}
            cx={300 + Math.cos(i * 57) * (115 + i * 1.55)}
            cy={270 + Math.sin(i * 57) * (103 + i * 1.24)}
            r={i % 9 === 0 ? 2 : 0.95}
            fill="#c1acff"
            opacity={0.2 + (i % 6) * 0.12}
          />
        ))}
        {[-32, 24, -63, 6].map((a, i) => (
          <ellipse
            key={a}
            cx="300"
            cy="270"
            rx={310 - i * 15}
            ry={150 + i * 22}
            transform={"rotate(" + a + " 300 270)"}
            stroke="#9373ff"
            opacity=".26"
            strokeDasharray={i === 2 ? "3 6" : ""}
            fill="none"
          />
        ))}
        {nodes.map(([x, y], i) => (
          <g key={x}>
            <path
              id={"wire" + i}
              d={`M300 270 Q ${(x + 300) / 2 + (i % 2 ? 40 : -40)} ${(y + 270) / 2 + 40} ${x} ${y}`}
              fill="none"
              stroke="#9a81ff"
              strokeWidth="1.6"
              className="lit"
            />
            {mounted && !reduced && (
              <circle r="3" fill="white" className="lit">
                <animateMotion
                  dur={3 + i * 0.37 + "s"}
                  repeatCount="indefinite"
                >
                  <mpath href={"#wire" + i} />
                </animateMotion>
              </circle>
            )}
          </g>
        ))}
        <g className="rotor" fill="none" stroke="#d0c2ff">
          <circle
            cx="300"
            cy="270"
            r="140"
            strokeDasharray="1 6"
            strokeWidth="4"
            opacity=".42"
          />
          <circle
            cx="300"
            cy="270"
            r="147"
            strokeDasharray="50 100 3 25"
            strokeWidth="2"
            opacity=".7"
          />
          <circle cx="447" cy="270" r="4" fill="white" className="lit" />
        </g>
        <g className="hub">
          <path
            d={hex}
            transform="translate(0 9)"
            stroke="url(#edge)"
            strokeWidth="5"
            fill="#331b86"
          />
          <path d={hex} fill="url(#face)" stroke="url(#edge)" strokeWidth="4" />
          <path
            d={hex}
            transform="translate(30 27) scale(.9)"
            fill="url(#in)"
            stroke="#bba2ff"
            strokeWidth="1.5"
          />
          <path
            d="M204 222 L296 164 Q303 161 311 166 L390 213 Q280 216 205 294Z"
            fill="white"
            opacity=".1"
          />
          <text
            x="300"
            y="303"
            textAnchor="middle"
            fill="#fff"
            fontFamily="Arial"
            fontWeight="bold"
            fontSize="99"
            letterSpacing="-6"
          >
            JS
          </text>
        </g>
      </svg>
      {interactive && !reduced && (
        <Boundary>
          <Suspense fallback={null}>
            <Scene nodes={nodes} />
          </Suspense>
        </Boundary>
      )}
      {nodes.map(([x, y, d], i) => {
        const Icon = icons[i];
        return (
          <button
            type="button"
            aria-label={services[i][0]}
            aria-pressed={selected === i}
            onClick={() => select(selected === i ? null : i)}
            className="orb"
            key={x}
            style={{
              left: x / 6 + "%",
              top: y / 5.4 + "%",
              width: d / 6 + "%",
            }}
          >
            <Icon size="44%" strokeWidth={1.65} />
          </button>
        );
      })}
      <div className="signal redis" aria-hidden>
        <i />
        Redis Cache <b>HIT</b>
      </div>
      <div className="signal api" aria-hidden>
        <strong>POST</strong> /api/v1/webhooks <b>200 OK</b>
      </div>
      <div className="signal db" aria-hidden>
        <i />
        PostgreSQL <b>Healthy</b>
      </div>
      <div className="nodeHint" aria-live="polite" key={selected ?? -1}>
        {selected === null ? (
          "Select a node to explore"
        ) : (
          <>
            <strong>{services[selected][0]}</strong> / {services[selected][1]}
          </>
        )}
      </div>
    </div>
  );
}
