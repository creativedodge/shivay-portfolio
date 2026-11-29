import { motion } from "framer-motion";
import {
  Target,
  Layers3,
  PencilRuler,
  Code2,
  ChartNoAxesColumnIncreasing,
  ArrowUpRight,
  Lightbulb,
  Compass,
  UsersRound,
  Search,
  Workflow,
} from "lucide-react";
import "./process-page.css";

const processSteps = [
  {
    number: "01",
    icon: Target,
    title: "Discover & Define",
    description:
      "Understand the idea, business goals, target audience and real problem to solve.",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Strategy & Planning",
    description:
      "Create a clear product, brand and technical roadmap with the right approach.",
  },
  {
    number: "03",
    icon: PencilRuler,
    title: "Design & Prototype",
    description:
      "Turn the strategy into brand identity, UI/UX and interactive prototypes.",
  },
  {
    number: "04",
    icon: Code2,
    title: "Build & Implement",
    description:
      "Develop, integrate and set up the product or platform with real-world functionality.",
  },
  {
    number: "05",
    icon: ChartNoAxesColumnIncreasing,
    title: "Launch & Grow",
    description:
      "Go live, monitor performance and continuously improve for long-term growth.",
  },
];

const toolGroups = [
  {
    title: "Design & UI/UX",
    tools: [
      { name: "Figma", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
    ],
  },
  {
    title: "Development",
    tools: [
      { name: "HTML5", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
      { name: "CSS3", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
      { name: "JavaScript", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "React", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "PHP", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
      { name: "WordPress", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/wordpress/wordpress-plain.svg" },
    ],
  },
  {
    title: "Product & Infrastructure",
    tools: [
      { name: "Cloudflare", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cloudflare/cloudflare-original.svg" },
      { name: "GitHub", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg", className: "github" },
      { name: "Firebase", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg" },
      { name: "MySQL", image: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
    ],
  },
  {
    title: "AI & Automation",
    tools: [
      { name: "OpenAI", image: "https://unpkg.com/@lobehub/icons-static-svg@latest/icons/openai.svg", className: "openai" },
      { name: "Gemini", image: "https://cdn.simpleicons.org/googlegemini" },
      { name: "Claude", image: "https://cdn.simpleicons.org/claude" },
      { name: "Google AI", image: "https://cdn.simpleicons.org/google" },
    ],
  },
  {
    title: "Project & Business",
    tools: [
      { name: "Product Strategy", icon: Compass },
      { name: "CRM", icon: UsersRound },
      { name: "SEO", icon: Search },
      { name: "Automation", icon: Workflow },
    ],
  },
];

function ToolLogo({ tool }) {
  const Icon = tool.icon;

  return (
    <span
      className={`process-tool-logo ${tool.className || ""} ${Icon ? "process-tool-generic" : ""}`}
      title={tool.name}
      aria-label={tool.name}
      role="img"
    >
      {tool.image || tool.slug ? (
        <img
          src={tool.image || `https://cdn.simpleicons.org/${tool.slug}`}
          alt=""
          loading="lazy"
          decoding="async"
        />
      ) : Icon ? (
        <Icon size={31} strokeWidth={1.8} aria-hidden="true" />
      ) : null}
    </span>
  );
}

export default function ProcessSection() {
  return (
    <section className="process-page" id="process">
      <div className="process-hero">
        <div className="process-hero-image" aria-hidden="true" />
        <div className="process-hero-shade" aria-hidden="true" />
        <div className="process-hero-copy">
          <p className="process-eyebrow">MY PROCESS <i /></p>
          <h1>
            From Idea to<br />
            Digital <em>Brand.</em>
          </h1>
          <p className="process-hero-description">
            A simple, structured and collaborative process to turn an idea
            into a real, scalable and recognizable brand.
          </p>
        </div>
        <div className="process-hero-note">
          <span className="note-kicker">THE FRAMEWORK</span>
          <strong>Idea → Plan → Design → Build → Launch</strong>
          <span>Research · Strategy · Execution · Growth</span>
        </div>
      </div>

      <div className="process-section-heading">
        <p className="process-eyebrow">THE PROCESS <i /></p>
        <span>5-Step Brand Building Framework</span>
      </div>

      <div className="process-steps">
        {processSteps.map(({ number, icon: Icon, title, description }, index) => (
          <motion.article
            className="process-step-card"
            key={number}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.07 }}
          >
            <span className="process-step-number">{number}</span>
            <div className="process-step-icon"><Icon size={34} strokeWidth={1.8} /></div>
            <h3>{title}</h3>
            <p>{description}</p>
          </motion.article>
        ))}
      </div>

      <div className="process-tools-section">
        <div className="process-section-heading">
          <p className="process-eyebrow">TOOLS & TECHNOLOGY <i /></p>
          <span>The tools I use to design, build, manage and grow digital brands.</span>
        </div>

        <div className="process-tools-panel">
          {toolGroups.map((group) => (
            <div className="process-tool-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="process-tool-list">
                {group.tools.map((tool) => <ToolLogo key={tool.name} tool={tool} />)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="process-cta">
        <div className="process-cta-icon"><Lightbulb size={34} /></div>
        <h2>Have an Idea or a Business Goal?</h2>
        <p>Let’s turn it into a well-designed, technically strong and growth-ready digital brand.</p>
        <a href="#contact">Start a Project <ArrowUpRight size={16} /></a>
      </div>
    </section>
  );
}
