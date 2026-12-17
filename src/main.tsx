import { useState, useEffect, type ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { motion, MotionConfig, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  X,
  Cloud,
  Layers,
  Server,
  CalendarDays,
  CreditCard,
  Radio,
  Network as Architecture,
  Copy,
  Phone,
} from "lucide-react";
import {
  profile as p,
  stats,
  capabilities,
  education,
  work,
} from "./data/profile";
import Projects from "./Projects";
import Stack from "./Stack";
import Network from "./Network";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import "./style.css";
const nav = ["About", "Lab", "Skills", "Projects", "Experience", "Contact"];
const mail = "mailto:" + p.email;
export { p as profile };
function Header() {
  const [open, set] = useState(false),
    [active, mark] = useState("");
  useEffect(() => {
    function update() {
      mark(
        nav
          .filter(
            (t) =>
              document.getElementById(t.toLowerCase())!.getBoundingClientRect()
                .top <
              innerHeight * 0.38,
          )
          .pop() ?? "",
      );
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") set(false);
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <header className="glass">
      <a
        className="logo"
        aria-label="Narendar Korem home"
        href="#home"
        onClick={() => set(false)}
      >
        N<span>K</span>
        <b>.</b>
      </a>
      <nav className={open ? "opened" : ""}>
        {nav.map((t) => (
          <a
            key={t}
            aria-current={active === t ? "location" : undefined}
            onClick={() => set(false)}
            href={"#" + t.toLowerCase()}
          >
            {t}
          </a>
        ))}
      </nav>
      <a
        className="resume"
        download="narendar-korem.pdf"
        href={
          import.meta.env.DEV
            ? "/resume/narender-korem.pdf"
            : "/resume/narendar-korem.pdf"
        }
      >
        <Download size={16} />
        Resume
      </a>
      <button
        aria-label="Toggle navigation"
        aria-expanded={open}
        className="md:hidden"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Social() {
  return (
    <div className="social">
      <a aria-label="GitHub" href={p.github}>
        <Github />
      </a>
      <a aria-label="LinkedIn" href={p.linkedin}>
        <Linkedin />
      </a>
      <a aria-label="Email" href={mail}>
        <Mail />
      </a>
      <span />
      <MapPin size={16} />
      {p.location}
    </div>
  );
}
import { Aurora, Progress } from "./Showcase";
import "./effects.css";
import Lab from "./Lab";

function Hero() {
  return (
    <section id="home">
      <Aurora />
      <div className="hero">
        <motion.div
          className="intro"
          initial={false}
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          {[
            <div className="available">
              <i />
              Open to Backend / Node.js Opportunities
            </div>,
            <h1>
              Narendar <span>Korem</span>
            </h1>,
            <div className="role">{p.role}</div>,
            <p>{p.pitch}</p>,
            <div className="actions">
              <a className="btn primary" href="#projects">
                Explore My Work <ArrowDown />
              </a>
              <a className="btn" href="#contact">
                Get in Touch <ArrowUpRight />
              </a>
            </div>,
            <Social />,
          ].map((el, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 14 },
                show: { opacity: 1, y: 0 },
              }}
            >
              {el}
            </motion.div>
          ))}
        </motion.div>
        <Network />
      </div>
      <div className="stats">
        {stats.map(([v, t], i) => {
          const Icon = [CalendarDays, Layers, CreditCard, Cloud][i];
          return (
            <div className="glass" key={v}>
              <div>
                <Icon />
                <strong>{v}</strong>
              </div>
              <p>{t}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
function Block({ id, children }: { id: string; children: ReactNode }) {
  return (
    <motion.section
      id={id.toLowerCase()}
      initial={{ opacity: 0.85, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "90px" }}
    >
      <small>{id}</small>
      {children}
    </motion.section>
  );
}
function Skills() {
  return (
    <Block id="Skills">
      <h2>Tech stack</h2>
      <Stack />
    </Block>
  );
}
function Contact() {
  const [toast, set] = useState(""),
    [draft, show] = useState("");
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => set(""), 2500);
      return () => clearTimeout(timer);
    }
  }, [toast]);
  return (
    <Block id="Contact">
      <div className="glass box split contact">
        <div>
          <h2>Get in touch</h2>
          <p>
            Hiring a backend developer or planning a new product? Tell me about
            your team, the problem you’re solving, and where I can help.
          </p>
          <a href={mail}>
            <Mail />
            {p.email}
          </a>
          <button
            className="btn"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(p.email);
                set("Copied!");
              } catch {
                set("Select the email address to copy it.");
              }
            }}
          >
            <Copy />
            Copy Email
          </button>
          <a href={"tel:" + p.phone.replace(" ", "")}>
            <Phone />
            {p.phone}
          </a>
          <Social />
        </div>
        <form
          onChange={() => show("")}
          onSubmit={(e) => {
            e.preventDefault();
            const d = new FormData(e.currentTarget);
            const url =
              mail +
              "?subject=" +
              encodeURIComponent("Portfolio enquiry from " + d.get("name")) +
              "&body=" +
              encodeURIComponent(
                d.get("message") +
                  "\n\n" +
                  d.get("name") +
                  "\n" +
                  d.get("email"),
              );
            show(url);
            window.location.href = url;
          }}
        >
          <label>
            Name
            <input
              required
              name="name"
              placeholder="Your full name"
              autoComplete="name"
              pattern=".*\S.*"
              maxLength={90}
            />
          </label>
          <label>
            Email
            <input
              required
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
            />
          </label>
          <label>
            Message
            <textarea
              required
              maxLength={1200}
              name="message"
              placeholder="Hi Narendar, we’re building a booking platform and need help with payments and real-time availability…"
              rows={4}
              onChange={(e) =>
                e.target.setCustomValidity(
                  e.target.value.trim() ? "" : "Enter a message",
                )
              }
            />
          </label>
          <button className="btn primary">
            Open email draft <ArrowUpRight />
          </button>
          {draft && (
            <p role="status">
              Send the draft in your email app. If it didn’t open, email{" "}
              <a href={draft}>{p.email}</a> directly.
            </p>
          )}
        </form>
      </div>
      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            role="status"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </Block>
  );
}
export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skipLink" href="#content">
        Skip to content
      </a>
      <Header />
      <Progress />
      <main id="content">
        <Hero />
        <Block id="About">
          <div className="split">
            <div>
              <h2>What I build</h2>
              <p>{p.summary}</p>
              <p className="mt-4">
                I also build and integrate admin dashboards and web apps with
                React and Next.js.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {capabilities.map(([name, t], i) => {
                const Icon = [Architecture, CreditCard, Radio, Cloud][i];
                return (
                  <div key={name} className="glass box">
                    <Icon />
                    <h3>{name}</h3>
                    <p>{t}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Block>
        <Block id="Lab">
          <Lab />
        </Block>
        <Skills />
        <Block id="Projects">
          <Projects />
        </Block>
        <Block id="Experience">
          <h2>Experience & education</h2>
          <div className="timeline">
            <div className="glass box">
              <small>Nov 2024 – Present</small>
              <h3>{p.role}</h3>Innoit Labs · {p.location}
              <ul>
                {work.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            {education.map(([date, name, school], i) => (
              <div className="glass box" key={name}>
                <small>{date}</small>
                <h3>{name}</h3>
                {school}{" "}
                {i === 1 && <strong className="text-violet-300"> · 95%</strong>}
              </div>
            ))}
          </div>
        </Block>
        <Contact />
      </main>
      <footer>
        © 2026 {p.name}
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <a href="#home">
          Back to Top <ArrowUp size={16} />
        </a>
      </footer>
    </MotionConfig>
  );
}
if (!import.meta.env.SSR) {
  const root = document.getElementById("root")!;
  if (root.hasChildNodes()) hydrateRoot(root, <App />);
  else createRoot(root).render(<App />);
}
