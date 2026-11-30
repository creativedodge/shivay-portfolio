import "./styles.css";
import "./brand-logo.css";
import "./work-page.css";
import "./brands-page.css";
import "./case-study-links.css";
import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import CaseStudyPage from "./CaseStudyPage.jsx";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDownRight,
  CircleSlash2,
  PanelsTopLeft,
  Code2,
  Layers3,
  ChartNoAxesColumnIncreasing,
  Menu,
  X,
  Target,
  Infinity as InfinityIcon,
  Download,
} from "lucide-react";
import ProcessSection from "./ProcessSection.jsx";
import shivayLogo from "./assets/shivay-logo.png";
import workspaceImage from "./assets/workspace-reference.jpg";
import flyMyJourneyImage from "./assets/fly-my-journey.png";
import ezetoLmsImage from "./assets/ezeto-lms.png";
import enhanceDermaImage from "./assets/enhancederma.png";
import madanCommunicationImage from "./assets/madan-communication.webp";
import dentistStudioImage from "./assets/the-dentist-studio.webp";
import hotelKingParkAvenueImage from "./assets/hotel-king-park-avenue.webp";
import abConstructionImage from "./assets/ab-construction.webp";
import jaiDeviHospitalImage from "./assets/jai-devi-hospital.webp";
import bvMahasabhaImage from "./assets/bv-mahasabha.webp";
import drSovikYadavOrthoCareImage from "./assets/dr-sovik-yadav-ortho-care.webp";
import ContactSection from "./ContactSection.jsx";
const navItems = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Work", "#work"],
  ["Brands", "#brands"],
  ["Process", "#process"],
  ["Contact", "#contact"],
];

const services = [
  { icon: CircleSlash2, title: "Brand Identity", sub: "Logo, Visuals, Brand Systems" },
  { icon: PanelsTopLeft, title: "Product Design", sub: "UI/UX, Prototypes, Design Systems" },
  { icon: Code2, title: "Web Development", sub: "Web Apps, CMS, Integrations" },
  { icon: Layers3, title: "Product Implementation", sub: "CRM, LMS, HMS, SaaS" },
  { icon: ChartNoAxesColumnIncreasing, title: "Digital Growth", sub: "SEO, Automation, Business Setup" },
];

const brands = [
  { key: "fmj", mark: "✈", name: "Fly My Journey", detail: "Travel & Holiday Platform" },
  { key: "cd", mark: "C", name: "Creative Dodge", detail: "IT Products & Services" },
  { key: "edu", mark: "▣", name: "EduNexa", detail: "Education Management" },
  { key: "hms", mark: "+", name: "HMS", detail: "Hospital Management" },
  { key: "evo", mark: "∞", name: "EVOLINK", detail: "Skills • Earning • Hiring" },
];

function BrandLogo({ brand }) {
  return (
    <div className={`brand-symbol ${brand.key}`} aria-hidden="true">
      {brand.mark}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");

  return (
    <header className="header">
      <a className="logo" href="#home" aria-label="SHIVAY home">
        <img className="shivay-brand-logo" src={shivayLogo} alt="SHIVAY™" />
      </a>

      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        {navItems.map(([label, href], index) => (
          <a
            key={label}
            className={activeNav === label ? "active" : ""}
            href={href}
            onClick={() => { setMenuOpen(false); setActiveNav(label); }}
          >
            {label}
          </a>
        ))}
      </nav>

      <a className="build-link" href="#contact">
        Let’s Build <ArrowUpRight size={15} />
      </a>

      <button
        className="menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div
        className="hero-workspace"
        style={{ backgroundImage: `url(${workspaceImage})` }}
      />
      <div className="hero-shade" />

      <div className="section-rail" aria-label="Page sections">
        {["01", "02", "03", "04", "05", "06"].map((n, i) => (
          <a
            key={n}
            className={i === 0 ? "selected" : ""}
            href={["#home", "#about", "#work", "#brands", "#process", "#contact"][i]}
          >
            {n}
          </a>
        ))}
      </div>

      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">
            BRAND BUILDER <b>/</b> PRODUCT DEVELOPER <i />
          </p>
          <h1>
            I Create<br />
            Digital Brands<span>.</span>
          </h1>
          <p className="hero-description">
            I help businesses and ideas turn into powerful brands, digital<br className="desktop-break" />
            products, and scalable platforms — with a blend of design, technology<br className="desktop-break" />
            and real business understanding.
          </p>
          <div className="hero-buttons">
            <a className="primary-button" href="#work">
              View My Work <ArrowUpRight size={16} />
            </a>
            <a className="secondary-button" href="#about">About Me</a>
          </div>
        </motion.div>
      </div>

      <div className="scroll-cue">
        <span>SCROLL TO EXPLORE</span>
        <i />
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services" id="capabilities">
      {services.map(({ icon: Icon, title, sub }) => (
        <a className="service" href="#contact" key={title}>
          <Icon className="service-icon" strokeWidth={1.55} />
          <span className="service-copy">
            <strong>{title}</strong>
            <small>{sub}</small>
          </span>
        </a>
      ))}
    </section>
  );
}

function FeaturedBrands() {
  return (
    <section className="featured" id="brand-preview">
      <div className="featured-intro">
        <p className="section-label"><i /> BRAND BUILDER</p>
        <h2>
          Turning Ideas Into<br />
          <em>Recognizable Brands.</em>
        </h2>
        <p>
          From logo to launch — I create cohesive brand identities, digital
          experiences and scalable systems that make businesses stand out.
        </p>
        <a className="explore-link" href="#work">
          Explore All Work <ArrowUpRight size={14} />
        </a>
      </div>

      <div className="brand-cards">
        {brands.map((brand, i) => (
          <motion.a
            href="#work"
            className={`brand-card ${brand.key}`}
            key={brand.key}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: i * 0.07, duration: 0.45 }}
          >
            <div className="brand-card-main">
              <BrandLogo brand={brand} />
              <strong>{brand.name}{brand.key === "cd" ? "®" : ""}</strong>
            </div>
            <span>{brand.detail}</span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

function WorkPreview() {
  const filters = [
    { label: "All Projects", count: 10 },
    { label: "Platforms", count: 2 },
    { label: "Healthcare", count: 4 },
    { label: "Business & Services", count: 3 },
    { label: "Hospitality", count: 1 },
  ];

  const featuredProject = {
    name: "Fly My Journey",
    slug: "fly-my-journey",
    category: "TRAVEL & HOLIDAY PLATFORM",
    description:
      "An AI-powered travel platform bringing trip planning, flights, hotels, holiday packages and travel assistance into one experience.",
    image: flyMyJourneyImage,
    url: "https://flymyjourney.com/",
    tags: ["Travel Platform", "AI Travel Assistant", "Trip Planning", "CRM Integration"],
    metrics: [
      { value: "55+", label: "Regions" },
      { value: "59+", label: "Holiday Packages" },
      { value: "AI", label: "Travel Assistant" },
      { value: "CRM", label: "Integrated Workflows" },
    ],
  };

  const projects = [
    {
      number: "02",
      name: "Lead Management System",
      slug: "lead-management-system",
      brand: "EZETO LMS",
      category: "CRM & LEAD MANAGEMENT",
      group: "Platforms",
      description:
        "A centralized lead operations dashboard with admission pipelines, follow-ups, campaign tracking and performance analytics.",
      image: ezetoLmsImage,
      imageAlt: "EZETO LMS lead management dashboard",
      mark: "LMS",
      theme: "lms",
      tags: ["CRM", "Dashboard", "Automation"],
      url: null,
    },
    {
      number: "03",
      name: "EnhanceDerma.in",
      slug: "enhancederma",
      brand: "ENHANCE DERMA",
      category: "SKINCARE E-COMMERCE",
      group: "Healthcare",
      description:
        "A premium skincare e-commerce experience for specialist-formulated skincare collections and product discovery.",
      image: enhanceDermaImage,
      imageAlt: "Enhance Derma skincare e-commerce homepage",
      mark: "ED",
      theme: "derma",
      tags: ["E-commerce", "Skincare", "Website"],
      url: "https://enhancederma.in/",
    },
    {
      number: "04",
      name: "Madan Communication",
      slug: "madan-communication",
      brand: "MADAN COMMUNICATION",
      category: "REPAIR & RETAIL",
      group: "Business & Services",
      description:
        "A business website for mobile and laptop repair, device accessories, Apple services and personalization offerings.",
      image: madanCommunicationImage,
      imageAlt: "Madan Communication homepage website screenshot",
      mark: "MC",
      theme: "madan",
      tags: ["Business Website", "Repair Services", "Retail"],
      url: "https://madancommunication.in/",
    },
    {
      number: "05",
      name: "The Dentist Studio",
      slug: "the-dentist-studio",
      brand: "THE DENTIST STUDIO",
      category: "DENTAL HEALTHCARE",
      group: "Healthcare",
      description:
        "A dental clinic website presenting treatments, doctor information, clinic details and appointment enquiries.",
      image: dentistStudioImage,
      imageAlt: "The Dentist Studio homepage website screenshot",
      mark: "TDS",
      theme: "dentist",
      tags: ["Healthcare", "Appointments", "Website"],
      url: "https://thedentiststudio.com/",
    },
    {
      number: "06",
      name: "Hotel King Park Avenue",
      slug: "hotel-king-park-avenue",
      brand: "KING PARK AVENUE",
      category: "HOSPITALITY WEBSITE",
      group: "Hospitality",
      description:
        "A hotel website for exploring rooms, dining, facilities, gallery information and stay enquiries in Agra.",
      image: hotelKingParkAvenueImage,
      imageAlt: "Hotel King Park Avenue homepage website screenshot",
      mark: "KPA",
      theme: "hotel",
      tags: ["Hospitality", "Hotel", "Enquiries"],
      url: "https://tntmedia.in/park/",
    },
    {
      number: "07",
      name: "A.B. Construction",
      slug: "ab-construction",
      brand: "A.B. CONSTRUCTION",
      category: "CONSTRUCTION & SUPPLY",
      group: "Business & Services",
      description:
        "A supplier website showcasing construction materials, product categories, service coverage and quote enquiries.",
      image: abConstructionImage,
      imageAlt: "A.B. Construction homepage website screenshot",
      mark: "AB",
      theme: "construction",
      tags: ["Business Website", "Construction", "Catalogue"],
      url: "https://tntmedia.in/AB/",
    },
    {
      number: "08",
      name: "Jai Devi Hospital",
      slug: "jai-devi-hospital",
      brand: "JAI DEVI HOSPITAL",
      category: "MULTISPECIALITY HOSPITAL",
      group: "Healthcare",
      description:
        "A hospital website presenting departments, doctors, facilities and appointment information for patients.",
      image: jaiDeviHospitalImage,
      imageAlt: "Jai Devi Hospital homepage website screenshot",
      mark: "JD",
      theme: "hospital",
      tags: ["Healthcare", "Hospital", "Appointments"],
      url: "https://jaidevihospital.com/",
    },
    {
      number: "09",
      name: "Bhartiya Vaishya Mahasabha",
      slug: "bv-mahasabha",
      brand: "BV MAHASABHA",
      category: "COMMUNITY & ORGANIZATION PORTAL",
      group: "Business & Services",
      description:
        "An organization portal for membership information, community activities, events, news and media updates.",
      image: bvMahasabhaImage,
      imageAlt: "Bhartiya Vaishya Mahasabha homepage website screenshot",
      mark: "BV",
      theme: "community",
      tags: ["Organization", "Membership", "Portal"],
      url: "https://bvmahasabha.com/",
    },
    {
      number: "10",
      name: "Dr. Sovik Yadav Ortho Care",
      slug: "dr-sovik-yadav-ortho-care",
      brand: "ORTHO CARE",
      category: "ORTHOPAEDIC & CLINIC WEBSITE",
      group: "Healthcare",
      description:
        "A specialist clinic website presenting orthopaedic expertise, doctor profiles and consultation information.",
      image: drSovikYadavOrthoCareImage,
      imageAlt: "Dr. Sovik Yadav Ortho Care homepage website screenshot",
      mark: "SY",
      theme: "ortho",
      tags: ["Healthcare", "Orthopaedics", "Clinic"],
      url: "https://drsovikyadavorthocare.com/",
    },
  ];

  const [activeFilter, setActiveFilter] = useState("All Projects");
  const showFeatured = activeFilter === "All Projects" || activeFilter === "Platforms";
  const visibleProjects = projects.filter((project) =>
    activeFilter === "All Projects" ? true : project.group === activeFilter
  );

  return (
    <section className="work-page" id="work">
      <div className="work-page-hero" style={{ backgroundImage: `url(${workspaceImage})` }}>
        <div className="work-page-hero-copy">
          <p className="work-page-eyebrow">MY WORK <i /></p>
          <h2>Projects <em>&</em> Case Studies<span>.</span></h2>
          <p>
            A collection of live websites, digital platforms and product
            implementations where I have worked on design, development,
            product setup and business execution.
          </p>
        </div>
      </div>

      <div className="work-filter-bar" role="group" aria-label="Filter projects">
        {filters.map((filter) => (
          <button
            type="button"
            key={filter.label}
            className={activeFilter === filter.label ? "work-filter active" : "work-filter"}
            onClick={() => setActiveFilter(filter.label)}
            aria-pressed={activeFilter === filter.label}
          >
            {filter.label} <span>({filter.count})</span>
          </button>
        ))}
      </div>

      {showFeatured && (
        <motion.article
          className="work-featured-project"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="work-featured-copy">
            <p className="work-featured-label"><span>★</span> FEATURED PROJECT</p>
            <div className="work-featured-title-row">
              <span className="work-featured-mark">✈</span>
              <div>
                <h3>{featuredProject.name}<sup>®</sup></h3>
                <p>{featuredProject.category}</p>
              </div>
            </div>
            <p className="work-featured-description">{featuredProject.description}</p>
            <div className="work-featured-tags">
              {featuredProject.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <div className="work-featured-metrics">
              {featuredProject.metrics.map((metric) => (
                <div key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
            <div className="work-featured-actions">
              <Link to={`/work/${featuredProject.slug}`} className="work-primary-action">
                Full Case Study <ArrowUpRight size={15} />
              </Link>
              <a href={featuredProject.url} target="_blank" rel="noreferrer" className="work-secondary-action">
                Live Preview <ArrowUpRight size={15} />
              </a>
              <a href="#work-projects" className="work-secondary-action">
                All Projects <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <a
            className="work-featured-screen"
            href={featuredProject.url}
            target="_blank"
            rel="noreferrer"
            aria-label="Open Fly My Journey live website"
          >
            <img src={featuredProject.image} alt="Fly My Journey live travel platform homepage" />
            <span className="work-screen-open"><ArrowUpRight size={18} /></span>
          </a>
        </motion.article>
      )}

      <div className="work-projects-heading" id="work-projects">
        <div>
          <p className="work-page-eyebrow">MY PROJECTS <i /></p>
          <span>{activeFilter === "All Projects" ? "Selected live work" : activeFilter}</span>
        </div>
        <span className="work-project-count">
          {activeFilter === "All Projects" ? "10 PROJECTS" : `${visibleProjects.length + (showFeatured ? 1 : 0)} PROJECTS`}
        </span>
      </div>

      <div className="work-project-grid">
        {visibleProjects.map((project, index) => (
          <motion.article
            className={`work-project-card ${project.theme}`}
            key={project.number}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4, delay: (index % 4) * 0.06 }}
          >
            <div className="work-project-cover">
              {project.image ? (
                <img src={project.image} alt={project.imageAlt} loading="lazy" />
              ) : (
                <div className="work-project-placeholder">
                  <span className="work-project-placeholder-mark">{project.mark}</span>
                  <span className="work-project-placeholder-name">{project.brand}</span>
                  <span className="work-project-placeholder-category">{project.category}</span>
                </div>
              )}
              <span className="work-project-number">{project.number} / 10</span>
            </div>
            <div className="work-project-info">
              <span className="work-project-category">{project.category}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="work-project-tags">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <div className="work-project-actions">
                {project.url ? (
                  <a className="work-project-link" href={project.url} target="_blank" rel="noreferrer">
                    Live Website <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="work-project-private">Private / Preview</span>
                )}
                <Link className="work-project-link case-study-link" to={`/work/${project.slug}`}>
                  Case Study <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="work-portfolio-cta">
        <div className="work-portfolio-cta-icon"><Layers3 size={31} /></div>
        <h3>Have a project in mind?</h3>
        <p>Let’s build a meaningful digital experience for your business.</p>
        <a href="#contact">Let’s Work Together <ArrowUpRight size={15} /></a>
      </div>
    </section>
  );
}

function AboutSection() {
  const stats = [
    { value: "2+", label: "Years of Experience" },
    { value: "20+", label: "Projects Delivered" },
    { value: "6+", label: "Happy Clients" },
    { value: "100%", label: "Focus on Quality" },
  ];

  const journey = [
    {
      year: "2023",
      text: "Completed BCA and started building real-world projects.",
    },
    {
      year: "2024 – 2025",
      text: "Worked at a digital agency, handled multiple client projects and product implementations.",
    },
    {
      year: "2026 – Present",
      text: "Building my own brands and products under Creative Dodge Technologies and working on long-term vision like EVOLINK.",
    },
  ];

  const philosophy = [
    {
      icon: Layers3,
      title: "Design with Purpose",
      text: "Every brand should have a clear identity and story.",
    },
    {
      icon: Code2,
      title: "Build for Real Use",
      text: "Practical, scalable and business-focused solutions.",
    },
    {
      icon: ChartNoAxesColumnIncreasing,
      title: "Create Long-Term Value",
      text: "Not just projects, but products and systems that grow.",
    },
    {
      icon: InfinityIcon,
      title: "Keep Evolving",
      text: "Learn, build, improve and take on bigger challenges.",
    },
  ];

  return (
    <section className="about-page" id="about">
      <div className="about-top">
        <div className="about-portrait">
          <div className="about-portrait-glow" />
          <span className="about-portrait-monogram">S.</span>
          <span className="about-portrait-caption">PORTRAIT IMAGE</span>
        </div>

        <div className="about-intro">
          <p className="about-eyebrow">ABOUT ME <i /></p>
          <h2>
            Hi, I’m Shivay<span>.</span>
          </h2>
          <div className="about-roles">
            <span>Brand Builder</span>
            <b>/</b>
            <span>Product Developer</span>
            <b>/</b>
            <span>Problem Solver</span>
          </div>
          <p className="about-description">
            I’m a developer, designer and brand builder from Agra, India.
            I turn ideas into digital brands, products and scalable
            platforms — by combining design, technology and real
            business understanding.
          </p>
          <div className="about-actions">
            <a className="about-resume-button" href="/resume.pdf" download>
              Download Resume <Download size={15} />
            </a>
            <a className="about-contact-button" href="#contact">
              Contact Me <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="about-stats">
          {stats.map((stat) => (
            <div className="about-stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="about-story">
        <div className="about-story-heading">
          <p className="about-eyebrow"><span>MY</span> STORY <i /></p>
          <h3>
            From a BCA Graduate<br />
            to a <em>Brand Builder.</em>
          </h3>
        </div>

        <p className="about-story-copy">
          I started my journey with a BCA degree in 2023 and a simple
          goal — to create real, practical solutions using technology.
          From building client websites and managing projects at an
          agency to now developing my own products and brands, the
          journey has been about learning, executing and growing
          one step at a time.
        </p>

        <blockquote className="about-quote">
          <span>“</span>
          <p>
            “I don’t just build websites, I build digital identities,
            products and systems that create real impact.”
          </p>
        </blockquote>
      </div>

      <div className="about-lower">
        <div className="about-journey">
          <p className="about-eyebrow"><span>MY</span> JOURNEY</p>
          <div className="journey-timeline">
            {journey.map((item) => (
              <div className="journey-item" key={item.year}>
                <div className="journey-marker" />
                <div>
                  <h4>{item.year}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="about-philosophy">
          <p className="about-eyebrow"><i /> MY PHILOSOPHY</p>
          <div className="philosophy-grid">
            {philosophy.map(({ icon: Icon, title, text }) => (
              <article className="philosophy-card" key={title}>
                <Icon size={32} strokeWidth={1.8} />
                <h4>{title}</h4>
                <p>{text}</p>
              </article>
            ))}
          </div>

          <div className="about-drive">
            <div className="about-drive-title">
              <Target size={30} />
              <h3>What Drives Me?</h3>
            </div>
            <p>
              To build meaningful brands, solve real business problems
              and create a long-term impact through technology.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function BrandsSection() {
  const metrics = [
    { icon: Layers3, value: "5+", label: "Active Brands" },
    { icon: PanelsTopLeft, value: "3", label: "Product Platforms" },
    { icon: Code2, value: "20+", label: "Clients Served" },
    { icon: ChartNoAxesColumnIncreasing, value: "1", label: "Long-Term Vision" },
  ];

  const ventures = [
    {
      key: "cd",
      slug: "creative-dodge-technologies",
      brand: { key: "cd", mark: "C", name: "Creative Dodge" },
      coverTitle: "Creative Dodge®",
      coverSubtitle: "Technologies",
      name: "Creative Dodge Technologies",
      description: "My technology venture to build digital products, brand experiences and business solutions for modern businesses.",
      role: "CORE VENTURE",
      tags: ["Agency", "Product", "IT Solutions"],
    },
    {
      key: "fmj",
      slug: "fly-my-journey",
      brand: { key: "fmj", mark: "✈", name: "Fly My Journey" },
      coverTitle: "Fly My Journey®",
      coverSubtitle: "Travel & Holiday Platform",
      name: "Fly My Journey",
      description: "A travel and holiday platform bringing destinations, bookings, trip planning and travel technology together.",
      role: "BUSINESS PLATFORM",
      tags: ["Travel Tech", "CRM", "Automation"],
      url: "https://flymyjourney.com/",
    },
    {
      key: "edu",
      slug: "edunexa",
      brand: { key: "edu", mark: "▣", name: "EduNexa" },
      coverTitle: "EduNexa®",
      coverSubtitle: "Education Management",
      name: "EduNexa",
      description: "An education management platform designed to support institutions with student, academic and administrative workflows.",
      role: "PRODUCT PLATFORM",
      tags: ["EdTech", "Web App", "Admin Panel"],
    },
    {
      key: "hms",
      slug: "hospital-management-system",
      brand: { key: "hms", mark: "+", name: "HMS" },
      coverTitle: "HMS®",
      coverSubtitle: "Hospital Management",
      name: "Hospital Management System",
      description: "A hospital management product concept for coordinating multi-doctor and multi-department operations.",
      role: "PRODUCT PLATFORM",
      tags: ["Healthcare", "EMR", "Operations"],
    },
    {
      key: "evo",
      slug: "evolink",
      brand: { key: "evo", mark: "∞", name: "EVOLINK" },
      coverTitle: "EVOLINK®",
      coverSubtitle: "Skills • Earning • Hiring",
      name: "EVOLINK",
      description: "A long-term ecosystem vision connecting learning, earning, hiring and professional opportunities.",
      role: "LONG-TERM VISION",
      tags: ["Skill Platform", "Earning", "Hiring"],
    },
  ];

  return (
    <section className="brands-page" id="brands">
      <div
        className="brands-hero"
        style={{ backgroundImage: `url(${workspaceImage})` }}
      >
        <div className="brands-hero-copy">
          <p className="brands-eyebrow">MY VENTURES <i /></p>
          <h2>Brands & <em>Ventures.</em></h2>
          <p className="brands-hero-description">
            A growing ecosystem of digital brands, products and platforms —
            from client solutions to my own long-term visions.
          </p>

          <div className="brands-metrics">
            {metrics.map(({ icon: Icon, value, label }) => (
              <div className="brands-metric" key={label}>
                <Icon size={25} strokeWidth={1.8} />
                <div>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="venture-grid">
        {ventures.map((venture, index) => (
          <motion.article
            className={`venture-card venture-${venture.key}`}
            key={venture.key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.42, delay: index * 0.07 }}
          >
            <div className="venture-card-cover">
              <div className="venture-cover-orbit venture-cover-orbit-one" />
              <div className="venture-cover-orbit venture-cover-orbit-two" />
              <div className="venture-cover-brand">
                <BrandLogo brand={venture.brand} />
                <strong>{venture.coverTitle}</strong>
                <span>{venture.coverSubtitle}</span>
              </div>
              <span className="venture-role">{venture.role}</span>
            </div>

            <div className="venture-card-info">
              <h3>{venture.name}</h3>
              <p>{venture.description}</p>
              <div className="venture-tags">
                {venture.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <div className="venture-actions">
                {venture.url ? (
                  <a href={venture.url} target="_blank" rel="noreferrer" className="venture-link">
                    Explore Venture <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <a href="#contact" className="venture-link">
                    Know More <ArrowUpRight size={14} />
                  </a>
                )}
                <Link to={`/work/${venture.slug}`} className="venture-case-link">
                  Case Study <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="ecosystem-section">
        <div className="ecosystem-intro">
          <p className="brands-eyebrow">THE BIGGER PICTURE <i /></p>
          <h2>Building a <em>Connected Ecosystem.</em></h2>
          <p>
            Not just individual products, but an integrated ecosystem that
            empowers people, businesses and ideas to grow.
          </p>
        </div>

        <div className="ecosystem-orbit" aria-label="Creative Dodge ecosystem diagram">
          <svg className="ecosystem-connectors" viewBox="0 0 520 330" preserveAspectRatio="none" aria-hidden="true">
            <line x1="260" y1="165" x2="95" y2="58" />
            <line x1="260" y1="165" x2="425" y2="58" />
            <line x1="260" y1="165" x2="95" y2="255" />
            <line x1="260" y1="165" x2="425" y2="255" />
            <line x1="260" y1="165" x2="260" y2="310" />
          </svg>

          <div className="ecosystem-core">
            <span className="ecosystem-core-mark">C<span>D</span></span>
            <strong>Ecosystem</strong>
          </div>

          <div className="ecosystem-satellite satellite-cd">
            <span className="satellite-mark cd-mark">C</span>
            <span><strong>Creative Dodge</strong><small>(Core)</small></span>
          </div>
          <div className="ecosystem-satellite satellite-fmj">
            <span className="satellite-mark fmj-mark">✈</span>
            <span><strong>Fly My Journey</strong><small>(Business)</small></span>
          </div>
          <div className="ecosystem-satellite satellite-edu">
            <span className="satellite-mark edu-mark">▣</span>
            <span><strong>EduNexa</strong><small>(Education)</small></span>
          </div>
          <div className="ecosystem-satellite satellite-hms">
            <span className="satellite-mark hms-mark">+</span>
            <span><strong>HMS</strong><small>(Healthcare)</small></span>
          </div>
          <div className="ecosystem-satellite satellite-evo">
            <span className="satellite-mark evo-mark">∞</span>
            <span><strong>EVOLINK</strong><small>(Long-Term Vision)</small></span>
          </div>
        </div>

        <aside className="ecosystem-vision">
          <p className="brands-eyebrow">MY VISION <i /></p>
          <span className="vision-quote-mark">“</span>
          <blockquote>
            To build a real ecosystem where learning, business, healthcare,
            travel and opportunities connect together through technology.
          </blockquote>
          <div className="vision-signature">Shivay <i /></div>
        </aside>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} SHIVAY™</span>
      <span>Independent by nature. Collaborative by design.</span>
      <a href="mailto:shivay@creativedodge.in">
        Let’s create something great together <ArrowUpRight size={14} />
      </a>
    </footer>
  );
}

function PortfolioHome() {
  return (
    <div className="site">
      <Header />
      <main>
        <Hero />
        <div className="content-wrap">
          <Services />
          <FeaturedBrands />
          <AboutSection />
          <WorkPreview />
          <BrandsSection />
          <ProcessSection />
        </div>
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/work/:slug" element={<CaseStudyPage />} />
        <Route path="*" element={<CaseStudyPage />} />
      </Routes>
    </BrowserRouter>
  );
}
