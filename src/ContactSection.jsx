import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  GitBranch,
  MessageCircle,
  CalendarDays,
  MapPin,
  Zap,
  ShieldCheck,
  User,
  BriefcaseBusiness,
  Clock3,
  MessageSquare,
}  from "lucide-react";
import contactWorkspaceImage from "./assets/workspace-reference.jpg";
import "./contact-page.css";

const WHATSAPP_NUMBER = "917536061159";

function LinkedInMark({ size = 23 }) {
  return (
    <span
      className="linkedin-mark"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.85,
      }}
      aria-label="LinkedIn"
    >
      in
    </span>
  );
}

const contactLinks = [
  {
    label: "Email Me",
    value: "shivay@creativedodge.in",
    href: "mailto:shivay@creativedodge.in",
    Icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "/in/shivay",
    href: "https://www.linkedin.com/in/shivay/",
    Icon: LinkedInMark,
  },
  {
    label: "GitHub",
    value: "github.com/creativedodge-technologies",
    href: "https://github.com/creativedodge-technologies",
    Icon: GitBranch,
  },
  {
    label: "WhatsApp",
    value: "+91 75360 61159",
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    Icon: MessageCircle,
  },
];

export default function ContactSection() {
  const [notice, setNotice] = useState("");

 
function handleSubmit(event) {
  event.preventDefault();
  setNotice("");

  const formData = new FormData(event.currentTarget);

  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const projectType = String(formData.get("projectType") || "").trim();
  const timeline = String(formData.get("timeline") || "").trim();
  const message = String(formData.get("message") || "").trim();

  const whatsappMessage = [
    "Hello Shivay! I have a project inquiry from your portfolio.",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Project Type: ${projectType}`,
    `Estimated Timeline: ${timeline}`,
    "",
    "Project Details:",
    message,
  ].join("\n");

  const whatsappUrl =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

  const whatsappWindow = window.open(whatsappUrl, "_blank");

  if (whatsappWindow) {
    whatsappWindow.opener = null;
    setNotice(
      "WhatsApp is ready with your inquiry. Please review and press Send."
    );
  } else {
    window.location.assign(whatsappUrl);
  }
}


  return (
    <section className="contact-page" id="contact">
      <div
        className="contact-background"
        style={{ backgroundImage: `url(${contactWorkspaceImage})` }}
        aria-hidden="true"
      />
      <div className="contact-background-shade" aria-hidden="true" />

      <div className="contact-container">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <p className="contact-eyebrow">GET IN TOUCH <i /></p>
          <h1>
            Let’s Build<br />
            Something <em>Together.</em>
          </h1>
          <p className="contact-intro-copy">
            Have an idea, a project or a brand in mind? I’d love to hear about it.
            <br className="contact-desktop-break" />
            Let’s turn it into a real, scalable digital solution.
          </p>
        </motion.div>

        <div className="contact-main-grid">
          <div className="contact-links-list">
            {contactLinks.map(({ label, value, href, Icon }, index) => (
              <motion.a
                className="contact-link-row"
                href={href}
                target={label === "Email Me" ? undefined : "_blank"}
                rel={label === "Email Me" ? undefined : "noreferrer"}
                key={label}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
              >
                <span className="contact-link-icon"><Icon size={23} /></span>
                <span className="contact-link-copy">
                  <strong>{label}</strong>
                  <small>{value}</small>
                </span>
                <ArrowUpRight className="contact-link-arrow" size={19} />
              </motion.a>
            ))}
          </div>

          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <div className="contact-form-heading">
              <h2>Send a Message</h2>
              <p>Tell me about your idea, requirement or collaboration.</p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-grid">
                <label className="contact-field">
                  <User size={19} aria-hidden="true" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    autoComplete="name"
                    required
                    maxLength={90}
                  />
                </label>

                <label className="contact-field">
                  <Mail size={19} aria-hidden="true" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    autoComplete="email"
                    required
                    maxLength={120}
                  />
                </label>

                <label className="contact-field">
                  <BriefcaseBusiness size={19} aria-hidden="true" />
                  <select name="projectType" defaultValue="" required>
                    <option value="" disabled>Project Type</option>
                    <option>Website / Web Application</option>
                    <option>E-commerce Website</option>
                    <option>Brand Identity & Design</option>
                    <option>CRM / LMS / SaaS</option>
                    <option>UI/UX Design</option>
                    <option>AI & Automation</option>
                    <option>Other / Not Sure Yet</option>
                  </select>
                </label>

                <label className="contact-field">
                  <Clock3 size={19} aria-hidden="true" />
                  <select name="timeline" defaultValue="" required>
                    <option value="" disabled>Estimated Timeline</option>
                    <option>As soon as possible</option>
                    <option>Within 2–4 weeks</option>
                    <option>Within 1–2 months</option>
                    <option>Within 3 months</option>
                    <option>Flexible / Just exploring</option>
                  </select>
                </label>
              </div>

              <label className="contact-message-field">
                <MessageSquare size={19} aria-hidden="true" />
                <textarea
                  name="message"
                  placeholder="Tell me about your project..."
                  rows={4}
                  required
                  minLength={10}
                  maxLength={2000}
                />
              </label>

              <div className="contact-submit-row">
                <button type="submit" className="contact-submit-button">
                  Send Message <ArrowUpRight size={16} />
                </button>
                <p className="contact-response-note">
                  <ShieldCheck size={17} />
                  WhatsApp inquiry · Usually replies within 12–24 hours
                </p>
              </div>

              {notice && (
                <p className="contact-submit-notice" role="status">
                  {notice}
                </p>
              )}
            </form>
          </motion.div>
        </div>

        <div className="contact-bottom-info">
          <div className="contact-bottom-item">
            <CalendarDays size={29} />
            <div>
              <strong>Availability</strong>
              <p>Open for new projects, product collaborations and long-term opportunities.</p>
            </div>
          </div>

          <div className="contact-bottom-item">
            <MapPin size={30} />
            <div>
              <strong>Location</strong>
              <p>Agra, Uttar Pradesh, India</p>
            </div>
          </div>

          <div className="contact-bottom-item contact-social-item">
            <Zap size={29} />
            <div>
              <strong>Let’s Connect</strong>
              <div className="contact-social-links">
                <a href="https://www.linkedin.com/in/shivay/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInMark size={19} /></a>
                <a href="https://github.com/creativedodge-technologies" target="_blank" rel="noreferrer" aria-label="GitHub"><GitBranch size={19} /></a>
                <a href="https://wa.me/917536061159" target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={19} /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
