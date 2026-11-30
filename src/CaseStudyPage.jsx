import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Newspaper,
  Bot,
  Trophy,
  UserRound,
  BriefcaseBusiness,
  LayoutDashboard,
  Workflow,
  Megaphone,
  GraduationCap,
  BarChart3,
  ShoppingBag,
  Layers3,
  Sparkles,
  HeartPulse,
  Stethoscope,
  CalendarDays,
  Hotel,
  Image as ImageIcon,
  MessageCircle,
  Search,
  Building2,
  UsersRound,
  Code2,
  CheckCircle2,
  Globe2,
  Zap,
  Compass,
  Smartphone,
  ListChecks,
  Store,
  Target,
  X,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { caseStudies, getCaseStudyBySlug } from "./data/case-studies.js";
import shivayLogo from "./assets/shivay-logo.png";
import "./case-study.css";

const featureIcons = {
  news: Newspaper,
  bot: Bot,
  rewards: Trophy,
  profile: UserRound,
  business: BriefcaseBusiness,
  dashboard: LayoutDashboard,
  pipeline: Workflow,
  campaign: Megaphone,
  admissions: GraduationCap,
  reports: BarChart3,
  store: ShoppingBag,
  layers: Layers3,
  spark: Sparkles,
  clean: HeartPulse,
  brand: Globe2,
  tools: Code2,
  mobile: Smartphone,
  health: Stethoscope,
  list: ListChecks,
  calendar: CalendarDays,
  hotel: Hotel,
  image: ImageIcon,
  message: MessageCircle,
  building: Building2,
  search: Search,
  users: UsersRound,
  user: UserRound,
  graduation: GraduationCap,
  zap: Zap,
  briefcase: BriefcaseBusiness,
  compass: Compass,
  target: Target,
};

function CaseStudyNav() {
  return (
    <header className="case-nav">
      <a href="/" className="case-nav-logo" aria-label="SHIVAY home">
        <img className="shivay-brand-logo" src={shivayLogo} alt="SHIVAY™" />
      </a>
      <nav className="case-nav-links" aria-label="Main navigation">
        <a href="/#home">Home</a>
        <a href="/#about">About</a>
        <a href="/#work" className="active">Work</a>
        <a href="/#brands">Brands</a>
        <a href="/#process">Process</a>
        <a href="/#contact">Contact</a>
      </nav>
      <a href="/#contact" className="case-nav-cta">Let’s Build <ArrowUpRight size={14} /></a>
    </header>
  );
}

function ProjectArtwork({ project, compact = false }) {
  if (project.coverImage) {
    return (
      <img
        className={`case-art-image${compact ? " compact" : ""}${project.coverImageFit === "contain" ? " contain" : ""}`}
        src={project.coverImage}
        alt={project.coverAlt || `${project.title} project preview`}
      />
    );
  }

  return (
    <div className={`case-art-placeholder ${project.theme || "default"} ${compact ? "compact" : ""}`}>
      <span className="case-art-orbit one" />
      <span className="case-art-orbit two" />
      <span className="case-art-mark">{project.mark || project.brand?.slice(0, 2) || "SH"}</span>
      <span className="case-art-brand">{project.brand || project.title}</span>
      <span className="case-art-category">{project.category}</span>
    </div>
  );
}

function CaseStudyNotFound() {
  return (
    <div className="case-study-page">
      <CaseStudyNav />
      <div className="case-not-found">
        <p className="case-eyebrow"><i /> PROJECT NOT FOUND</p>
        <h1>This case study<br /><em>isn’t here yet.</em></h1>
        <p>The project URL may be incorrect or the case study hasn’t been published.</p>
        <a href="/#work" className="case-button primary">Back to Projects <ArrowLeft size={15} /></a>
      </div>
    </div>
  );
}

export default function CaseStudyPage() {
  const { slug } = useParams();
  const project = getCaseStudyBySlug(slug);
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    if (!activeImage) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleLightboxKeys(event) {
      if (event.key === "Escape") {
        setActiveImage(null);
      }

      if (!project?.gallery?.length) return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveImage((current) => {
          const currentIndex = project.gallery.findIndex(
            (item) => item.title === current?.title
          );
          const direction = event.key === "ArrowRight" ? 1 : -1;
          const nextIndex = (currentIndex + direction + project.gallery.length) % project.gallery.length;
          return project.gallery[nextIndex];
        });
      }
    }

    window.addEventListener("keydown", handleLightboxKeys);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleLightboxKeys);
    };
  }, [activeImage, project]);

  if (!project) return <CaseStudyNotFound />;

  const nextProject = getCaseStudyBySlug(project.nextSlug);
  const previousProject = getCaseStudyBySlug(project.previousSlug);

  return (
    <div className="case-study-page">
      <CaseStudyNav />

      <main className="case-study-main">
        <div className="case-breadcrumbs">
          <a href="/#home">Home</a><span>/</span>
          <a href="/#work">Work</a><span>/</span>
          <span>Case Study</span><span>/</span>
          <strong>{project.title}</strong>
        </div>

        <section className="case-hero">
          <div className="case-hero-copy">
            <span className="case-status"><i /> {project.status}</span>
            <p className="case-eyebrow"><i /> {project.category}</p>
            <h1>{project.title}<span>.</span></h1>
            <p className="case-hero-summary">{project.summary}</p>
            <div className="case-hero-actions">
              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="case-button primary">
                  Visit Live Site <ArrowUpRight size={16} />
                </a>
              ) : (
                <span className="case-button muted"><Globe2 size={15} /> {project.status}</span>
              )}
              <a href="#case-overview" className="case-button secondary">Explore Case Study <ArrowUpRight size={15} /></a>
            </div>
            <div className="case-hero-meta">
              <span>{project.type}</span>
              <span>{project.brand}</span>
            </div>
          </div>

          <motion.div
            className="case-hero-visual"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <ProjectArtwork project={project} />
            <div className="case-visual-caption">
              <span>PROJECT SHOWCASE</span>
              <strong>{project.title}</strong>
            </div>
          </motion.div>
        </section>

        {project.stats?.length > 0 && (
          <section className="case-stats" aria-label="Project facts">
            {project.stats.map((stat) => (
              <div className="case-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </section>
        )}
        {project.statsNote && <p className="case-stats-note">{project.statsNote}</p>}

        <div className="case-content-grid">
          <div className="case-content-main">
            <section className="case-section case-overview" id="case-overview">
              <p className="case-section-label"><i /> 01 / OVERVIEW</p>
              <h2>Project <em>Overview</em></h2>
              <p className="case-body-copy">{project.overview}</p>
              <div className="case-overview-strip">
                <span><Layers3 size={17} /> {project.type}</span>
                <span><Target size={17} /> {project.category}</span>
              </div>
            </section>

            <section className="case-two-cards">
              <article className="case-info-card">
                <p className="case-section-label"><i /> 02 / THE CHALLENGE</p>
                <h3>The Challenge</h3>
                <p>{project.challenge}</p>
              </article>
              <article className="case-info-card solution">
                <p className="case-section-label"><i /> 03 / THE SOLUTION</p>
                <h3>Our Solution</h3>
                <p>{project.solution}</p>
              </article>
            </section>

            <section className="case-role-stack">
              <article className="case-role-card">
                <div className="case-card-heading"><UserRound size={23} /><h3>My Role</h3></div>
                <strong>{project.role}</strong>
                <p>{project.roleDescription}</p>
              </article>
              <article className="case-role-card">
                <div className="case-card-heading"><Layers3 size={23} /><h3>Project Scope</h3></div>
                <div className="case-chip-list">
                  {project.capabilities.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            </section>

            <section className="case-section case-outcome">
              <p className="case-section-label"><i /> 05 / THE OUTCOME</p>
              <h2>What this project <em>delivers.</em></h2>
              <p className="case-body-copy">{project.outcome}</p>
            </section>

          </div>

          <aside className="case-feature-rail">
            <div className="case-feature-heading">
              <p className="case-section-label"><i /> 04 / KEY FEATURES</p>
              <h2>Features & <em>Modules</em></h2>
              <p>Explore the parts that shape this project experience.</p>
            </div>
            <div className="case-feature-list">
              {project.features.map((feature, index) => {
                const Icon = featureIcons[feature.icon] || CheckCircle2;
                return (
                  <motion.article
                    className="case-feature-card"
                    key={feature.title}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.35, delay: index * 0.04 }}
                  >
                    {feature.image ? (
                      <button
                        type="button"
                        className={`case-feature-media case-feature-media-button ${feature.imageFit || ""}`}
                        onClick={() => setActiveImage(
                          project.gallery.find((item) => item.image === feature.image) || {
                            image: feature.image,
                            title: feature.title,
                            description: feature.description,
                          }
                        )}
                        aria-label={`View full image: ${feature.title}`}
                      >
                        <img
                          src={feature.image}
                          alt={feature.imageAlt || `${feature.title} interface screenshot`}
                          loading="lazy"
                        />
                        <span className="case-image-open-hint"><ZoomIn size={14} /> View full image</span>
                      </button>
                    ) : (
                      <div className="case-feature-media case-feature-icon-only">
                        <div className="case-feature-icon"><Icon size={23} /></div>
                      </div>
                    )}
                    <div className="case-feature-copy">
                      <span>{feature.detail}</span>
                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
            <div className="case-feature-tags">
              <p className="case-section-label"><i /> PLATFORM AREAS</p>
              <div className="case-chip-list">
                {project.platformAreas.map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
          </aside>
        </div>

        {project.gallery?.length > 0 && (
          <section className="case-gallery-section" aria-label="Project image gallery">
            <div className="case-gallery-heading">
              <div>
                <p className="case-section-label"><i /> 06 / PROJECT GALLERY</p>
                <h2>Inside the <em>Experience.</em></h2>
              </div>
              <span>{project.gallery.length} screens · Select any image to view it larger</span>
            </div>
            <div className="case-gallery-grid">
              {project.gallery.map((item) => (
                <figure className="case-gallery-item" key={item.title}>
                  <button
                    type="button"
                    className="case-gallery-open"
                    onClick={() => setActiveImage(item)}
                    aria-label={`Open full image: ${item.title}`}
                  >
                    <img src={item.image} alt={item.title} loading="lazy" />
                    <span><ZoomIn size={15} /> View full image</span>
                  </button>
                  <figcaption>
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {activeImage && (
          <div
            className="case-lightbox-backdrop"
            role="presentation"
            onMouseDown={() => setActiveImage(null)}
          >
            <motion.div
              className="case-lightbox-dialog"
              role="dialog"
              aria-modal="true"
              aria-label={`Image preview: ${activeImage.title}`}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              onMouseDown={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="case-lightbox-close"
                onClick={() => setActiveImage(null)}
                aria-label="Close image preview"
              >
                <X size={21} />
              </button>
              <div className="case-lightbox-media">
                <img src={activeImage.image} alt={activeImage.title} />
              </div>
              <div className="case-lightbox-caption">
                <div>
                  <strong>{activeImage.title}</strong>
                  <p>{activeImage.description}</p>
                </div>
                <span>ESC to close · Arrow keys to browse</span>
              </div>
              {project.gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    className="case-lightbox-arrow previous"
                    onClick={() => {
                      const index = project.gallery.findIndex((item) => item.title === activeImage.title);
                      setActiveImage(project.gallery[(index - 1 + project.gallery.length) % project.gallery.length]);
                    }}
                    aria-label="Previous image"
                  ><ChevronLeft size={22} /></button>
                  <button
                    type="button"
                    className="case-lightbox-arrow next"
                    onClick={() => {
                      const index = project.gallery.findIndex((item) => item.title === activeImage.title);
                      setActiveImage(project.gallery[(index + 1) % project.gallery.length]);
                    }}
                    aria-label="Next image"
                  ><ChevronRight size={22} /></button>
                </>
              )}
            </motion.div>
          </div>
        )}

        <section className="case-bottom-nav">
          <Link to={`/work/${previousProject?.slug || "fly-my-journey"}`} className="case-project-nav-card">
            <span><ArrowLeft size={15} /> PREVIOUS PROJECT</span>
            <strong>{previousProject?.title || "Back to first project"}</strong>
          </Link>
          <a href="/#work" className="case-all-projects">All Projects <ArrowUpRight size={15} /></a>
          <Link to={`/work/${nextProject?.slug || "fly-my-journey"}`} className="case-project-nav-card next">
            <span>NEXT PROJECT <ArrowRight size={15} /></span>
            <strong>{nextProject?.title || "Explore projects"}</strong>
          </Link>
        </section>
      </main>

      <footer className="case-footer">
        <span>© {new Date().getFullYear()} SHIVAY™</span>
        <span>Independent by nature. Collaborative by design.</span>
        <a href="/#contact">Start a conversation <ArrowUpRight size={14} /></a>
      </footer>
    </div>
  );
}
