
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Factory,
  Menu,
  X,
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Truck,
  Settings,
  ChevronRight,
} from "lucide-react";
import "./App.css";

const products = [
  {
    number: "01",
    name: "Structural Steel",
    description: "Steel solutions for industrial and structural applications.",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "02",
    name: "Steel Fabrication",
    description: "Fabrication solutions designed around project requirements.",
    image:
      "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "03",
    name: "Industrial Components",
    description: "Components for industrial and engineering projects.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=85",
  },
];

const services = [
  {
    icon: <Factory />,
    title: "Manufacturing",
    text: "Industrial manufacturing solutions with attention to quality.",
  },
  {
    icon: <Settings />,
    title: "Custom Fabrication",
    text: "Solutions developed to match your project requirements.",
  },
  {
    icon: <Truck />,
    title: "Project Support",
    text: "Support from enquiry through project delivery.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      "Thank you for your enquiry! The website form is currently in preview mode. We will connect it to Supabase next."
    );
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-wrapper">
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <Factory size={25} />
          </span>
          <span>
            <strong>SRI CITRUS</strong>
            <small>INDUSTRIES</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["Home", "About", "Products", "Services", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}
          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            Get a Quote <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="eyebrow">
                <span className="orange-line" />
                ENGINEERING • MANUFACTURING • INDUSTRY
              </span>
              <h1>
                BUILT FOR
                <br />
                <span>STRENGTH.</span>
                <br />
                MADE FOR
                <br />
                THE FUTURE.
              </h1>
              <p>
                Industrial solutions driven by precision, quality, and a
                commitment to getting the job done right.
              </p>
              <div className="hero-buttons">
                <a href="#products" className="btn-primary">
                  Explore Products <ArrowUpRight size={18} />
                </a>
                <a href="#about" className="btn-outline">
                  Discover Our Company
                </a>
              </div>
            </motion.div>
          </div>
          <div className="hero-bottom">
            <span>PRECISION IN EVERY DETAIL</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
          <div className="hero-number">01 / 04</div>
        </section>

        <section className="intro-strip">
          <p>
            BUILDING INDUSTRY THROUGH <span>QUALITY & PRECISION.</span>
          </p>
        </section>

        <section className="section about-section" id="about">
          <div className="section-label">
            <span>01</span> / ABOUT US
          </div>
          <div className="about-grid">
            <div>
              <h2>
                ENGINEERED
                <br />
                TO <span>PERFORM.</span>
              </h2>
            </div>
            <div className="about-copy">
              <p className="large-copy">
                Strong foundations. Smart solutions. Reliable partnerships.
              </p>
              <p>
                Sri Citrus Industries is focused on delivering industrial
                solutions with care, consistency, and attention to detail.
                We believe every project deserves thoughtful execution and
                dependable service.
              </p>
              <a href="#contact" className="text-link">
                Talk to our team <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <div className="values-row">
            <div>
              <ShieldCheck />
              <span>Quality Focus</span>
            </div>
            <div>
              <Settings />
              <span>Precision Work</span>
            </div>
            <div>
              <Truck />
              <span>Reliable Support</span>
            </div>
          </div>
        </section>

        <section className="products-section section" id="products">
          <div className="section-label">
            <span>02</span> / OUR PRODUCTS
          </div>
          <div className="section-heading">
            <div>
              <h2>
                WHAT WE <span>DO.</span>
              </h2>
              <p>Explore our industrial product and solution categories.</p>
            </div>
            <a href="#contact" className="text-link">
              Discuss a project <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="product-grid">
            {products.map((product, index) => (
              <motion.article
                className="product-card"
                key={product.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
              >
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="product-number">{product.number}</span>
                  <a href="#contact" className="product-arrow" aria-label="Enquire">
                    <ArrowUpRight />
                  </a>
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="services-section section" id="services">
          <div className="section-label">
            <span>03</span> / OUR SERVICES
          </div>
          <div className="section-heading">
            <div>
              <h2>
                SOLUTIONS THAT
                <br />
                <span>MOVE INDUSTRY.</span>
              </h2>
            </div>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <motion.div
                className="service-card"
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a href="#contact" aria-label={`Ask about ${service.title}`}>
                  <ChevronRight />
                </a>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="project-banner">
          <div className="project-banner-overlay" />
          <div className="project-banner-content">
            <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
            <h2>
              LET'S BUILD
              <br />
              SOMETHING <span>STRONG.</span>
            </h2>
            <a href="#contact" className="btn-primary">
              Start an Enquiry <ArrowUpRight size={18} />
            </a>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="section-label">
            <span>04</span> / CONTACT US
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <h2>
                LET'S TALK
                <br />
                <span>BUSINESS.</span>
              </h2>
              <p>
                Have a question or a project to discuss? Send us an enquiry.
                Our team can follow up with you.
              </p>
              <div className="contact-detail">
                <Mail />
                <span>
                  <small>EMAIL</small>
                  Add your business email
                </span>
              </div>
              <div className="contact-detail">
                <Phone />
                <span>
                  <small>PHONE</small>
                  Add your business phone
                </span>
              </div>
              <div className="contact-detail">
                <MapPin />
                <span>
                  <small>LOCATION</small>
                  Add your business address
                </span>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send an Enquiry</h3>
              <p>Fill in your details and tell us about your requirements.</p>
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
              />
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your project..."
                rows="4"
                required
              />
              <button type="submit" className="btn-primary form-button">
                Submit Enquiry <ArrowUpRight size={18} />
              </button>
              <small className="form-note">
                Preview form — database connection will be added next.
              </small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand footer-brand">
          <span className="brand-icon">
            <Factory size={24} />
          </span>
          <span>
            <strong>SRI CITRUS</strong>
            <small>INDUSTRIES</small>
          </span>
        </a>
        <p>Industrial solutions built around quality and precision.</p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sri Citrus Industries.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
