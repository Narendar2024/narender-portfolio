import { useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Braces,
  Database,
  FlaskConical,
  Grid2X2,
  Cloud,
  Server,
  Wallet,
  CodeXml,
} from "lucide-react";
import { skills } from "./data/profile";
import { Tabs } from "./Projects";
import "./stack.css";

// Asset, accent, and the engineering task shown beneath each name.
const tools: Record<string, [string, string, string]> = {
  JavaScript: ["javascript", "f7df1e", "Application logic"],
  TypeScript: ["typescript-icon", "469bff", "Type safety"],
  "Node.js": ["nodejs-icon", "71d759", "Server runtime"],
  "Express.js": ["express", "cdd8fb", "API routing"],
  NestJS: ["nestjs", "ed2357", "Modular APIs"],
  "REST APIs": ["", "a28aff", "HTTP services"],
  "Socket.IO": ["socketdotio", "b9c7eb", "Live updates"],
  BullMQ: ["bullmq.png", "ed8871", "Background jobs"],
  SQL: ["", "69caff", "Query design"],
  MySQL: ["mysql-icon", "52bff0", "Transactions"],
  PostgreSQL: ["postgresql", "599eed", "Relational data"],
  Neon: ["neon-icon", "48e6b7", "Cloud Postgres"],
  Prisma: ["prisma", "9eafe4", "Typed queries"],
  Sequelize: ["sequelize", "45abf9", "Data models"],
  Redis: ["redis", "ff5146", "Caching"],
  Razorpay: ["razorpay", "599cff", "Payment flows"],
  Stripe: ["stripe", "8878ff", "Subscriptions"],
  Cashfree: ["cashfree.png", "9972ff", "Split payments"],
  "Firebase (FCM)": ["firebase-icon", "ffad33", "Push messaging"],
  MSG91: ["msg91", "43acf5", "OTP delivery"],
  "Brevo (Email & WhatsApp)": ["brevo", "39d398", "Email & WhatsApp"],
  "AWS (EC2, S3, SQS, Route 53)": ["aws", "ffad32", "EC2, S3, SQS, Route 53"],
  DigitalOcean: ["digitalocean", "308fff", "Cloud hosting"],
  Docker: ["docker-icon", "47afff", "Containers"],
  Nginx: ["nginx", "37d990", "Reverse proxy"],
  PM2: ["pm2-icon", "ae7fff", "Process management"],
  "GitHub Actions": ["github-actions", "408fff", "CI/CD"],
  "Let's Encrypt": ["letsencrypt", "fbc755", "TLS certificates"],
  Cloudinary: ["cloudinary-icon", "729dff", "Media delivery"],
  Sharp: ["sharp", "9bd871", "Image processing"],
  "Next.js": ["nextjs-icon", "d1dbfa", "Web applications"],
  React: ["react", "62dbff", "Admin interfaces"],
  "Tailwind CSS": ["tailwindcss-icon", "37d2e8", "UI styling"],
  Jest: ["jest", "e16379", "Unit tests"],
  Supertest: ["", "ba91ff", "API tests"],
  Sentry: ["sentry", "d88ceb", "Error tracking"],
  Zod: ["zod", "66aaff", "Schema validation"],
  "Swagger/OpenAPI": ["swagger", "a0eb32", "API documentation"],
  Git: ["git-icon", "ff6749", "Version control"],
  Postman: ["postman-icon", "ff784c", "API requests"],
};
const categoryIcons = [Grid2X2, Server, Database, Wallet, Cloud, CodeXml];

export default function Stack() {
  const [value, onChange] = useState("All");
  const reduced = useReducedMotion();
  const items = Object.entries(skills)
    .filter(([group]) => value === "All" || group === value)
    .flatMap(([, list]) => list);
  return (
    <>
      <Tabs
        items={Object.keys(skills)}
        id="skills-filter"
        icons={categoryIcons}
        {...{ value, onChange }}
      />
      <motion.ul
        key={value}
        className="stackGrid"
        initial={value === "All" ? false : "hidden"}
        whileInView="shown"
        viewport={{ once: true, margin: "60px" }}
        variants={{ shown: { transition: { staggerChildren: 0.018 } } }}
      >
        {items.map((skill) => {
          const [file, color, task] = tools[skill];
          const Icon =
            skill === "SQL"
              ? Database
              : skill === "Supertest"
                ? FlaskConical
                : Braces;
          const name = skill.startsWith("AWS ")
            ? "AWS"
            : skill.startsWith("Brevo ")
              ? "Brevo"
              : skill;
          return (
            <motion.li
              key={skill}
              className="stackTile"
              style={{ "--brand": "#" + color } as CSSProperties}
              variants={{
                hidden: { y: 14, opacity: 0, scale: 0.94 },
                shown: { y: 0, opacity: 1, scale: 1 },
              }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              whileHover={reduced ? undefined : { y: -5, scale: 1.025 }}
              whileTap={reduced ? undefined : { scale: 0.97 }}
              onPointerMove={(event) => {
                if (reduced || event.pointerType === "touch") return;
                const el = event.currentTarget,
                  rect = el.getBoundingClientRect();
                el.style.setProperty(
                  "--light",
                  event.clientX -
                    rect.left +
                    "px " +
                    (event.clientY - rect.top) +
                    "px",
                );
              }}
            >
              <span className="brandMark" aria-hidden>
                {file ? (
                  <img
                    width="36"
                    height="36"
                    loading="lazy"
                    alt=""
                    src={"/tech/" + file + (file.includes(".") ? "" : ".svg")}
                  />
                ) : (
                  <Icon size={31} />
                )}
              </span>
              <div>
                <strong>{name}</strong>
                <span>{task}</span>
              </div>
            </motion.li>
          );
        })}
      </motion.ul>
    </>
  );
}
