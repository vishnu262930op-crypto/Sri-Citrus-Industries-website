import Admin from "./Admin";
import { supabase } from "./supabase";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, ArrowDown, Menu, X,
  Factory, Package, Building2, Phone, Mail, MapPin,
  Award, Settings, Globe, CheckCircle2, Send,
  MoveUpRight, Sparkles
} from "lucide-react";
import "./App.css";

const products = [
  "product-1.jpeg", "product-2.jpeg", "product-3.jpeg",
  "product-4.jpeg", "product-5.jpeg", "product-6.jpeg",
  "product-7.jpeg", "product-8.jpeg", "product-9.jpeg",
  "product-10.jpeg", "product-16.jpeg", "product-17.jpeg"
];

const projects = Array.from({ length: 15 }, (_, i) =>
  `project-${i + 1}.jpeg`
);

const pages = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Products", path: "/products" },
  { name: "Manufacturing", path: "/manufacturing" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

function App() {
  const [page, setPage] = useState(
  window.location.pathname === "/admin"
    ? "/admin"
    : pages.some(item => item.path === window.location.pathname)
      ? window.location.pathname
      : "/"
);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleBack = () => {
  setPage(
    window.location.pathname === "/admin"
      ? "/admin"
      : pages.some(item => item.path === window.location.pathname)
        ? window.location.pathname
        : "/"
  );

  setMenuOpen(false);
};

    window.addEventListener("popstate", handleBack);
    return () => window.removeEventListener("popstate", handleBack);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function navigate(path) {
    if (path !== page) {
      window.history.pushState({}, "", path);
      setPage(path);
    }
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
if (window.location.pathname === "/admin") {
  return <Admin />;
}
  return (
    <div className="site">
      <header className="navbar">
        <button className="brand" onClick={() => navigate("/")} aria-label="Sri Citrus Industries home">
          <img
  className="brand-logo"
  src="/images/logo.jpeg"
  alt="Sri Citrus Industries"
/>
          <span className="brand-name">
            SRI CITRUS
            <small>INDUSTRIES</small>
          </span>
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {pages.map(item => (
            <button
              key={item.path}
              className={page === item.path ? "nav-link active" : "nav-link"}
              onClick={() => navigate(item.path)}
            >
              {item.name}
            </button>
          ))}
          <button className="nav-contact" onClick={() => navigate("/contact")}>
            Get in touch <ArrowUpRight size={16} />
          </button>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <AnimatePresence mode="wait">
        <motion.main
          key={page}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28 }}
        >
          {page === "/" && <Home navigate={navigate} />}
          {page === "/about" && <About navigate={navigate} />}
          {page === "/products" && <Products navigate={navigate} />}
          {page === "/manufacturing" && <Manufacturing navigate={navigate} />}
          {page === "/projects" && <Projects />}
          {page === "/contact" && <Contact />}
        </motion.main>
      </AnimatePresence>

      <Footer navigate={navigate} />
    </div>
  );
}

function Eyebrow({ children }) {
  return <div className="eyebrow"><span />{children}</div>;
}

function PageHero({ number, title, subtitle, image }) {
  return (
    <section className="page-hero">
      {image && (
  <div
    className="page-hero-image"
    style={{ backgroundImage: `url(${image})` }}
  />
)}
      <div className="page-hero-inner">
        <div className="section-label">{number} / SRI CITRUS INDUSTRIES</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="page-hero-index">SRI CITRUS <span>—</span> {number}</div>
    </section>
  );
}

function SectionHeading({ label, title, action, onAction }) {
  return (
    <div className="section-heading">
      <div>
        <div className="section-label">{label}</div>
        <h2>{title}</h2>
      </div>
      {action && (
        <button className="underlined-btn" onClick={onAction}>
          {action} <ArrowUpRight size={17} />
        </button>
      )}
    </div>
  );
}

function Home({ navigate }) {
  return (
    <>
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          >
            <motion.div className="hero-kicker" variants={fadeUp}>
              <span /> INDUSTRY · INNOVATION · EXCELLENCE
            </motion.div>
            <motion.h1 variants={fadeUp}>
              BUILT ON<br />
              <span>QUALITY.</span><br />
              DRIVEN BY<br />
              PURPOSE.
            </motion.h1>
            <motion.p variants={fadeUp}>
              A commitment to dependable work, thoughtful processes and
              quality-focused industrial solutions.
            </motion.p>
            <motion.div className="hero-actions" variants={fadeUp}>
              <button className="primary-btn" onClick={() => navigate("/about")}>
                Discover our company <ArrowUpRight size={18} />
              </button>
              <button className="light-link" onClick={() => navigate("/products")}>
                Explore products <ArrowRight size={17} />
              </button>
            </motion.div>
          </motion.div>
        </div>
        <div className="hero-bottom">
          <span>01 — SRI CITRUS INDUSTRIES</span>
          <span>QUALITY / COMMITMENT / PROGRESS</span>
          <button onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}>
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </button>
        </div>
        <div className="hero-side-label">INDUSTRIAL EXCELLENCE</div>
      </section>

      <section className="intro section-pad">
        <div className="section-label">01 / WHO WE ARE</div>
        <div className="intro-grid">
          <h2>Building with purpose.<br /><span>Growing with confidence.</span></h2>
          <div className="intro-copy">
            <p className="lead">
              Sri Citrus Industries is focused on quality, consistency and
              professional standards. We believe lasting work begins with
              attention to detail and a commitment to doing things well.
            </p>
            <button className="underlined-btn" onClick={() => navigate("/about")}>
              Discover our story <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </section>

      <section className="value-band">
        <div><Factory /><span>Industrial focus</span></div>
        <div><Award /><span>Quality commitment</span></div>
        <div><Settings /><span>Process driven</span></div>
        <div><Globe /><span>Future focused</span></div>
      </section>

      <section className="section-pad products-preview">
        <SectionHeading
          label="02 / OUR PRODUCTS"
          title={<>A closer look at<br /><span>what we do.</span></>}
          action="View all products"
          onAction={() => navigate("/products")}
        />
        <div className="product-grid">
          {products.slice(0, 3).map((photo, i) => (
            <ProductCard photo={photo} index={i} key={photo} />
          ))}
        </div>
      </section>

      <section className="feature-story">
        <div className="feature-story-image" />
        <div className="feature-story-content">
          <div className="section-label">03 / OUR CAPABILITIES</div>
          <h2>Focused on<br /><span>doing it right.</span></h2>
          <p>
            Explore our manufacturing approach, industrial work and project
            gallery to learn more about Sri Citrus Industries.
          </p>
          <button className="primary-btn" onClick={() => navigate("/manufacturing")}>
            Explore our capabilities <ArrowUpRight size={18} />
          </button>
        </div>
      </section>

      <section className="section-pad project-preview">
        <SectionHeading
          label="04 / SELECTED WORK"
          title={<>Work that reflects<br /><span>our commitment.</span></>}
          action="Explore projects"
          onAction={() => navigate("/projects")}
        />
        <div className="project-preview-grid">
          <img src="/images/project-1.jpeg" alt="Sri Citrus project" loading="lazy" />
          <img src="/images/project-2.jpeg" alt="Sri Citrus project" loading="lazy" />
          <img src="/images/project-3.jpeg" alt="Sri Citrus project" loading="lazy" />
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-glow" />
        <div className="section-label">LET'S START A CONVERSATION</div>
        <h2>Have something<br /><span>in mind?</span></h2>
        <p>Connect with Sri Citrus Industries to discuss your enquiry.</p>
        <button className="primary-btn" onClick={() => navigate("/contact")}>
          Contact our team <ArrowUpRight size={18} />
        </button>
      </section>
    </>
  );
}

function ProductCard({ photo, index }) {
  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.07 }}
    >
      <div className="product-photo">
        <img
          src={`/images/${photo}`}
          alt={`Sri Citrus product ${index + 1}`}
          loading="lazy"
        />
        <span className="photo-number">0{index + 1}</span>
      </div>

      <div className="product-info">
        <span>PRODUCT {String(index + 1).padStart(2, "0")}</span>
        <ArrowUpRight size={18} />
      </div>
    </motion.article>
  );
}
function About({ navigate }) {
  return (
    <>
      <PageHero
        number="01"
        title={<>ABOUT <span>US.</span></>}
        subtitle="The people, principles and purpose behind Sri Citrus Industries."
        image="/images/project-14.jpeg"
      />
      <section className="section-pad about-intro">
        <div className="about-statement">
          <div className="section-label">OUR APPROACH</div>
          <h2>Quality is not<br />an extra. It's the<br /><span>foundation.</span></h2>
        </div>
        <div className="about-description">
          <p className="lead">
            Sri Citrus Industries is committed to dependable work, consistent
            standards and continuous improvement. Our approach is built around
            care, responsibility and attention to detail.
          </p>
          <p>
            We value strong working relationships and believe that progress
            comes from listening, learning and delivering with purpose.
          </p>
          <button className="underlined-btn" onClick={() => navigate("/products")}>
            Explore our products <ArrowUpRight size={17} />
          </button>
        </div>
      </section>
      <section className="about-image-band">
        <img src="/images/project-1.jpeg" alt="Sri Citrus Industries work" loading="lazy" />
        <div>
          <span className="section-label">OUR COMMITMENT</span>
          <h2>Built around<br /><span>what matters.</span></h2>
        </div>
      </section>
      <section className="section-pad values-section">
        <SectionHeading label="OUR PRINCIPLES" title={<>The values behind<br /><span>our work.</span></>} />
        <div className="values-grid">
          <ValueCard icon={<Award />} number="01" title="Quality" text="A consistent focus on standards, care and attention to detail." />
          <ValueCard icon={<Building2 />} number="02" title="Commitment" text="A professional approach to our work and relationships." />
          <ValueCard icon={<Settings />} number="03" title="Improvement" text="Learning and refining our processes as we move forward." />
        </div>
      </section>
    </>
  );
}

function ValueCard({ icon, number, title, text }) {
  return (
    <div className="value-card">
      <div className="value-card-top">{icon}<span>{number}</span></div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function Products({ navigate }) {
  return (
    <>
      <PageHero
        number="02"
        title={<>OUR <span>PRODUCTS.</span></>}
        subtitle="Browse the product gallery of Sri Citrus Industries."
      />
      <section className="section-pad">
        <SectionHeading
          label="PRODUCT COLLECTION"
          title={<>Explore our<br /><span>catalogue.</span></>}
        />
        <div className="gallery-note">
          <span>PRODUCT GALLERY</span>
          <span>{products.length} PHOTOGRAPHS</span>
        </div>
        <div className="product-grid full-product-grid">
          {products.map((photo, i) => (
            <ProductCard photo={photo} index={i} key={photo} />
          ))}
        </div>
      </section>
      <section className="gallery-cta">
        <h2>Need more information?</h2>
        <button className="primary-btn" onClick={() => navigate("/contact")}>
          Send an enquiry <ArrowUpRight size={18} />
        </button>
      </section>
    </>
  );
}

function Manufacturing({ navigate }) {
  return (
    <>
      <PageHero
        number="03"
        title={<>MANUFACTURING<span>.</span></>}
        subtitle="A quality-focused approach to process, precision and continuous improvement."
        image="/images/project-14.jpeg"
      />
      <section className="section-pad manufacturing-intro">
        <div>
          <div className="section-label">OUR APPROACH</div>
          <h2>Thoughtful processes.<br /><span>Dependable work.</span></h2>
        </div>
        <div>
          <p className="lead">
            We believe strong industrial work depends on careful planning,
            attention to detail and a commitment to consistent standards.
          </p>
          <p className="muted-copy">
            Explore the photographs below for a closer look at our work and
            industrial environment.
          </p>
        </div>
      </section>
      <section className="manufacturing-mosaic">
        <img className="mosaic-large" src="/images/project-1.jpeg" alt="Industrial work" loading="lazy" />
        <img src="/images/project-2.jpeg" alt="Project detail" loading="lazy" />
        <img src="/images/project-3.jpeg" alt="Project detail" loading="lazy" />
      </section>
      <section className="section-pad manufacturing-bottom">
        <div className="section-label">DISCOVER MORE</div>
        <h2>See our work<br /><span>in action.</span></h2>
        <button className="primary-btn" onClick={() => navigate("/projects")}>
          View project gallery <ArrowUpRight size={18} />
        </button>
      </section>
    </>
  );
}

function Projects() {
  return (
    <>
      <PageHero
        number="04"
        title={<>OUR <span>PROJECTS.</span></>}
        subtitle="A visual collection of work and project photographs."
      />

      <section className="section-pad">
        <SectionHeading
          label="PROJECT PORTFOLIO"
          title={<>A closer look at<br /><span>our work.</span></>}
        />

        <div className="gallery-note">
          <span>PROJECT GALLERY</span>
          <span>{projects.length} PHOTOGRAPHS</span>
        </div>

        <div className="project-grid">
          {projects.map((photo, i) => (
            <motion.article
              className="project-card"
              key={photo}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
            >
              <img
                src={`/images/${photo}`}
                alt={`Sri Citrus project ${i + 1}`}
                loading="lazy"
              />

              <div className="project-card-caption">
                <span>PROJECT {String(i + 1).padStart(2, "0")}</span>
                <MoveUpRight size={18} />
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setSubmitted(false);
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
console.log("Customer name:", formData.get("name"));
    const enquiry = {
  customer_name: String(formData.get("name") || "").trim(),
  email: String(formData.get("email") || "").trim(),
  phone: String(formData.get("phone") || "").trim(),
  subject: String(formData.get("subject") || "").trim(),
  message: String(formData.get("message") || "").trim(),
};

if (!enquiry.customer_name) {
  setErrorMessage("Please enter your name.");
  setLoading(false);
  return;
}
    try {
      const { error } = await supabase
        .from("enquiries")
        .insert([enquiry]);

      if (error) throw error;

      setSubmitted(true);
      form.reset();
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageHero
        number="05"
        title={<>LET'S <span>CONNECT.</span></>}
        subtitle="Have a question or an enquiry? We'd be glad to hear from you."
      />

      <section className="section-pad contact-layout">
        <div className="contact-copy">
          <div className="section-label">GET IN TOUCH</div>
          <h2>Let's start a<br /><span>conversation.</span></h2>
          <p className="lead">
            Send us a message and tell us a little about what you're looking for.
          </p>

          <div className="contact-info-card">
            <div className="contact-info-icon"><Mail /></div>
            <div><span>Email</span><small>Official email address to be added</small></div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon"><Phone /></div>
            <div><span>Phone</span><small>Official phone number to be added</small></div>
          </div>

          <div className="contact-info-card">
            <div className="contact-info-icon"><MapPin /></div>
            <div><span>Location</span><small>Company address to be added</small></div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-heading">
            <span className="section-label">SEND AN ENQUIRY</span>
            <h3>How can we help?</h3>
            <p>Fill in the details below.</p>
          </div>

          <label>
            Your name
            <input name="name" type="text" placeholder="Enter your name" required />
          </label>

          <label>
            Email address
            <input name="email" type="email" placeholder="Enter your email" required />
          </label>

          <label>
            Phone number
            <input name="phone" type="tel" placeholder="Enter your phone number" required />
          </label>

          <label>
            Subject
            <input name="subject" type="text" placeholder="What is this regarding?" required />
          </label>

          <label>
            Your message
            <textarea name="message" rows="4" placeholder="Tell us about your enquiry..." required />
          </label>

          <button className="primary-btn form-submit" type="submit" disabled={loading}>
            {loading ? "Sending..." : "Submit enquiry"}
            <Send size={16} />
          </button>

          {submitted && (
            <p className="form-notice">
              Thank you! Your enquiry has been submitted successfully.
            </p>
          )}

          {errorMessage && (
            <p className="form-notice">
              Unable to submit your enquiry: {errorMessage}
            </p>
          )}

          <p className="form-footnote">
            Your information will be used to respond to your enquiry.
          </p>
        </form>
      </section>
    </>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-identity">
          <button
            className="brand footer-brand-button"
            onClick={() => navigate("/")}
          >
            <span className="brand-mark">SC<span>.</span></span>
            <span className="brand-name">
              SRI CITRUS<small>INDUSTRIES</small>
            </span>
          </button>
          <p>Quality. Commitment. Progress.</p>
        </div>

        <div className="footer-links">
          <span className="footer-heading">EXPLORE</span>
          {pages.map(item => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Sri Citrus Industries. All rights reserved.
        </span>
        <span>Designed with purpose.</span>
        <button
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
        >
          BACK TO TOP ↑
        </button>
      </div>
    </footer>
  );
}

export default App;
