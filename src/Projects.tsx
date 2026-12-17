import {
  useState,
  useRef,
  useEffect,
  type CSSProperties,
  type ReactNode,
} from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
  type LucideIcon,
} from "lucide-react";
import { projects, systems, type Project } from "./data/projects";
export function Tabs({
  icons,
  items,
  value,
  onChange,
  id,
}: {
  items: string[];
  icons?: LucideIcon[];
  value: string;
  onChange: (v: string) => void;
  id: string;
}) {
  return (
    <div className="tabs">
      {["All", ...items].map((t, index) => {
        const Icon = icons?.[index];
        return (
          <button
            key={t}
            aria-pressed={t === value}
            onClick={() => onChange(t)}
          >
            {t === value && (
              <motion.span
                layoutId={id}
                transition={{ type: "spring", damping: 28, stiffness: 330 }}
              />
            )}
            {Icon && <Icon aria-hidden size={16} />}
            {t}
          </button>
        );
      })}
    </div>
  );
}
export function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <motion.span whileHover={{ y: -3 }} key={t}>
          {t}
        </motion.span>
      ))}
    </div>
  );
}
function Flow({ flow }: { flow: string }) {
  return (
    <div className="flow">
      {flow.split(" → ").map((t, i) => (
        <div key={t}>
          {i > 0 && (
            <svg width="23" height="12" aria-hidden>
              <path
                stroke="currentColor"
                d="M0 6H22l-4-4m4 4-4 4"
                fill="none"
              />
              <circle cx="2" cy="6" r="2" fill="currentColor" />
            </svg>
          )}
          <span>{t}</span>
        </div>
      ))}
    </div>
  );
}
type Shot = Project["shots"][number];
function Thumbs({
  shots,
  shot,
  change,
}: {
  shots: Shot[];
  shot: Shot;
  change: (s: Shot) => void;
}) {
  return (
    <div className="thumbs">
      {shots.map((s) => (
        <button
          key={s.src}
          aria-label={s.caption}
          aria-pressed={s === shot}
          onClick={() => change(s)}
        >
          <img loading="lazy" src={s.src} alt="" />
        </button>
      ))}
    </div>
  );
}
function Frame({ shot, open }: { shot: Shot; open: () => void }) {
  return (
    <button
      className="frame"
      aria-label={"Expand " + shot.caption}
      onClick={open}
    >
      <span>
        <i />
        <i />
        <i />
        {shot.tag}
        <Maximize2 size={14} />
      </span>
      <motion.img
        key={shot.src}
        initial={{ opacity: 0.5 }}
        animate={{ opacity: 1 }}
        loading="lazy"
        src={shot.src}
        alt={shot.caption}
      />
    </button>
  );
}
function Dialog({
  children,
  close,
  label,
  full = false,
  step,
}: {
  step?: (n: number) => void;
  children: ReactNode;
  close: () => void;
  label: string;
  full?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step?.(1);
        if (e.key === "ArrowLeft") step?.(-1);
      }}
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        e.stopPropagation();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      className={full ? "full" : ""}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 18 }}
        className="panel"
      >
        <button className="round close" aria-label="Close" onClick={close}>
          <X />
        </button>
        {children}
      </motion.div>
    </dialog>
  );
}
function Study({
  p,
  initial,
  close,
}: {
  p: Project;
  initial: Shot;
  close: () => void;
}) {
  const [filter, set] = useState("All"),
    [shot, select] = useState(initial),
    [large, expand] = useState(false),
    [zoom, toggle] = useState(false);
  const shots = p.shots.filter((s) => filter === "All" || s.tag === filter);
  function change(s: Shot) {
    select(s);
    toggle(false);
  }
  function step(n: number) {
    change(shots[(shots.indexOf(shot) + n + shots.length) % shots.length]);
  }
  const thumbs = <Thumbs {...{ shots, shot, change }} />;
  return (
    <Dialog close={close} label={p.name}>
      <small>{p.role}</small>
      <h2>{p.name}</h2>
      <p>{p.title}</p>
      <Tabs
        id="gallery"
        items={[...new Set(p.shots.map((s) => s.tag))]}
        value={filter}
        onChange={(v) => {
          set(v);
          change(p.shots.find((s) => s.tag === v) ?? p.shots[0]);
        }}
      />
      <Frame shot={shot} open={() => expand(true)} />
      {thumbs}
      <p>{shot.caption}</p>
      {p.name === "MyVilej" && (
        <p className="text-xs">
          Sample/masked demo data shown to protect user privacy.
        </p>
      )}
      <div className="challenge">
        <h3>{p.challenge.title}</h3>
        <dl>
          <dt>Problem</dt>
          <dd>{p.challenge.problem}</dd>
          <dt>Solution</dt>
          <dd>{p.challenge.solution}</dd>
          <dt>Technical decisions</dt>
          <dd>{p.challenge.decisions}</dd>
          <dt>Outcome</dt>
          <dd>{p.challenge.outcome}</dd>
        </dl>
      </div>
      <h3>Architecture</h3>
      <Flow flow={p.flow} />
      <h3>Other engineering work</h3>
      <p className="mb-5">{p.points[2]}</p>
      <Tags items={p.stack} />
      {p.url && (
        <a className="btn mt-6" href={p.url} target="_blank" rel="noreferrer">
          Visit bhkprops.com <ArrowUpRight />
        </a>
      )}
      <AnimatePresence>
        {large && (
          <Dialog
            full
            step={step}
            label="Screenshot viewer"
            close={() => {
              expand(false);
              toggle(false);
            }}
          >
            <div className="viewer">
              <button
                autoFocus
                className="round zoom"
                aria-label="Toggle zoom"
                onClick={() => toggle(!zoom)}
              >
                {zoom ? <ZoomOut /> : <ZoomIn />}
              </button>
              <div
                className={"picture " + (zoom ? "magnified" : "")}
                key={shot.src}
              >
                <motion.img
                  initial={{ opacity: 0.4, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  src={shot.src}
                  alt={shot.caption}
                  onClick={() => toggle(!zoom)}
                />
              </div>
              <div className="flex items-center justify-between gap-3">
                <button
                  className="round"
                  aria-label="Previous"
                  onClick={() => step(-1)}
                >
                  <ChevronLeft />
                </button>
                <p>{shot.caption}</p>
                <button
                  className="round"
                  aria-label="Next"
                  onClick={() => step(1)}
                >
                  <ChevronRight />
                </button>
              </div>
              {thumbs}
            </div>
          </Dialog>
        )}
      </AnimatePresence>
    </Dialog>
  );
}
function Feature({ p }: { p: Project }) {
  const [shot, change] = useState(p.shots[0]),
    [open, set] = useState(false),
    reduced = useReducedMotion();
  return (
    <article
      style={
        { "--accent": p.accent, "--secondary": p.secondary } as CSSProperties
      }
    >
      <motion.div
        className="glass feature"
        initial={{ opacity: 0.85, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        onPointerMove={(e) => {
          if (reduced || e.pointerType === "touch") return;
          const el = e.currentTarget,
            r = el.getBoundingClientRect(),
            x = (e.clientX - r.left) / r.width,
            y = (e.clientY - r.top) / r.height;
          el.style.transform = `perspective(1200px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg)`;
          el.style.setProperty("--spot", x * 100 + "% " + y * 100 + "%");
        }}
        onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
      >
        <div>
          <Frame shot={shot} open={() => set(true)} />
          <Thumbs shots={p.shots} {...{ shot, change }} />
        </div>
        <div>
          <small>
            0{projects.indexOf(p) + 1}　/　{p.category}
          </small>
          <h3>{p.name}</h3>
          <p>{p.title}</p>
          <div className="credit">
            {p.role} <span>·</span> {p.shots.length} screens
          </div>
          <ul>
            {p.points.slice(0, 2).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <Tags items={p.stack.slice(0, 5)} />
          <button className="btn mt-6" onClick={() => set(true)}>
            View Case Study <ArrowUpRight />
          </button>
        </div>
      </motion.div>
      <AnimatePresence>
        {open && <Study p={p} initial={shot} close={() => set(false)} />}
      </AnimatePresence>
    </article>
  );
}
export default function Projects() {
  const [value, onChange] = useState("All");
  return (
    <>
      <h2>Flagship projects</h2>
      <p>
        Explore the public products and admin tools side by side. Each case
        study traces a request from the interface to the services behind it.
      </p>
      <Tabs
        items={projects.map((p) => p.category)}
        id="project"
        {...{ value, onChange }}
      />
      <div>
        {projects
          .filter((p) => value === "All" || value === p.category)
          .map((p) => (
            <Feature p={p} key={p.name} />
          ))}
      </div>
      <h2 className="mt-24">Additional backend systems</h2>
      <div className="grid md:grid-cols-2 gap-5 mt-9">
        {systems.map((s) => (
          <article key={s.name} className="glass box">
            <Flow flow={s.flow} />
            <h3>{s.name}</h3>
            <p className="mb-6">{s.description}</p>
            <Tags items={s.stack} />
          </article>
        ))}
      </div>
    </>
  );
}
