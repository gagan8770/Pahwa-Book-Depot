
import { useState, useEffect } from "react";
import {
  ShoppingBag,
  Menu,
  MapPin,
  Phone,
  MessageCircle,
  BookOpen,
  Printer,
  FileText,
  ArrowRight,
  Clock,
} from "lucide-react";

import "./App.css";

const PHONE = "919896240448";

const products = [
  {
    title: "School Stationery",
    description:
      "Pens, pencils, erasers, geometry boxes and everyday classroom essentials.",
    image: "/images/stationery.jpg",
  },
  {
    title: "Notebooks & Registers",
    description:
      "Notebooks, registers and writing essentials for students and professionals.",
    image: "/images/notebooks.jpg",
  },
  {
    title: "Art & Craft",
    description:
      "Colouring supplies, drawing materials and creative essentials for every idea.",
    image: "/images/art-craft.jpg",
  },
  {
    title: "Office Supplies",
    description:
      "Useful stationery and desk essentials to keep your workplace organised.",
    image: "/images/office-item.jpg",
  },
];

const services = [
  {
    name: "Photocopy",
    description: "Clear and quality photocopy services.",
    icon: FileText,
  },
  {
    name: "Printouts",
    description: "Convenient document printing.",
    icon: Printer,
  },
  {
    name: "Spiral Binding",
    description: "Professional document binding.",
    icon: BookOpen,
  },
  {
    name: "Lamination",
    description: "Protect your important documents.",
    icon: FileText,
  },
];

const brands = [
  { name: "DOMS", className: "doms" },
  { name: "Apsara", className: "apsara" },
  { name: "NATRAJ", className: "natraj" },
  { name: "Youva", className: "youva" },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappLink = `https://wa.me/${PHONE}?text=${encodeURIComponent(
    "Hello Pahwa Book Depot, I want to make an enquiry."
  )}`;

  const getProductWhatsAppLink = (productTitle) =>
    `https://wa.me/${PHONE}?text=${encodeURIComponent(
      `Hello Pahwa Book Depot, I would like to enquire about ${productTitle}. Please share the available options and details.`
    )}`;

  const closeMenu = () => setMenuOpen(false);

  // SCROLL REVEAL ANIMATION
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("is-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {/* TOP BAR */}
      <div className="topbar topbar-animate">
        Serving Generations With Trust Since 1956
      </div>

      {/* NAVIGATION */}
      <header className="navbar navbar-animate">
        <a href="#home" className="logo">
          PAHWA <span>BOOK DEPOT</span>
          <small>BOOKS • STATIONERY • PRINTING</small>
        </a>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <Menu />
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#products" onClick={closeMenu}>Products</a>
          <a href="#brands" onClick={closeMenu}>Brands</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#about" onClick={closeMenu}>Our Story</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="cart-btn"
        >
          <ShoppingBag size={18} />
          Enquire Now
        </a>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow hero-item hero-delay-1">
            A LEGACY OF TRUST SINCE 1956
          </p>

          <h1 className="hero-item hero-delay-2">
            Everything You Need.
            <br />
            <span>All in One Place.</span>
          </h1>

          <p className="hero-description hero-item hero-delay-3">
            Your neighbourhood destination for quality stationery,
            school supplies, office essentials, printing and more.
          </p>

          <div className="hero-buttons hero-item hero-delay-4">
            <a href="#products" className="primary-btn">
              Explore Products <ArrowRight size={17} />
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Us
            </a>
          </div>

          <div className="hero-trust hero-item hero-delay-5">
            <strong>1956</strong>
            <span>Three generations. One trusted destination.</span>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="products" id="products">
        <p className="eyebrow reveal reveal-up">
          EXPLORE OUR COLLECTION
        </p>

        <h2 className="reveal reveal-up">
          What Are You Looking For?
        </h2>

        <p className="section-description reveal reveal-up">
          Discover products for school, office, creativity and everyday needs.
        </p>

        <div className="product-grid">
          {products.map((product, index) => (
            <div
              className="product-card reveal reveal-up"
              key={product.title}
              style={{ "--reveal-delay": `${index * 160}ms` }}
            >
              <img
                src={product.image}
                alt={product.title}
                className="product-image"
                loading="lazy"
              />

              <div className="product-card-content">
                <h3>{product.title}</h3>

                <p>{product.description}</p>

                <a
                  href={getProductWhatsAppLink(product.title)}
                  target="_blank"
                  rel="noreferrer"
                  className="product-link"
                  aria-label={`Enquire about ${product.title} on WhatsApp`}
                >
                  <MessageCircle size={16} />
                  Enquire on WhatsApp
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TRUSTED BRANDS SECTION */}
      <section className="brands" id="brands">
        <p className="eyebrow reveal reveal-up">
          OUR PARTNERS
        </p>

        <h2 className="reveal reveal-up">
          Brands You Trust
        </h2>

        <p className="section-description reveal reveal-up">
          Quality stationery from brands loved by generations.
        </p>

        <div className="brand-grid">
          {brands.map((brand, index) => (
            <div
              className={`brand-card reveal zoom-in ${brand.className}`}
              key={brand.name}
              style={{ "--reveal-delay": `${index * 160}ms` }}
            >
              {brand.name}
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services" id="services">
        <p className="eyebrow reveal reveal-up">
          WHAT WE OFFER
        </p>

        <h2 className="reveal reveal-up">
          Our Services
        </h2>

        <p className="section-description reveal reveal-up">
          Convenient and reliable services for your everyday requirements.
        </p>

        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                className="service-card reveal reveal-up"
                key={service.name}
                style={{ "--reveal-delay": `${index * 160}ms` }}
              >
                <Icon size={35} />
                <h3>{service.name}</h3>
                <p>{service.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* OUR STORY SECTION */}
      <section className="story" id="about">
        <div className="story-layout">

          {/* LEFT SIDE - FAMILY STORY */}
          <div className="story-content">
            <p className="eyebrow reveal reveal-left">
              OUR FAMILY LEGACY
            </p>

            <h2 className="reveal reveal-left">
              Three Generations.
              <br />
              One Legacy of Trust.
            </h2>

            <div className="story-year reveal zoom-in">
              1956
            </div>

            <p className="story-intro reveal reveal-left">
              A journey that started with a small step and grew into
              a family legacy spanning three generations.
            </p>

            <div className="story-timeline">

              <div
                className="story-item reveal reveal-up"
                style={{ "--reveal-delay": "100ms" }}
              >
                <span className="timeline-number">01</span>
                <div>
                  <h3>The Beginning</h3>
                  <h4>Om Parkash Pahwa</h4>
                  <p>
                    After helping his father in their family kiryana
                    store, Om Parkash Pahwa started Pahwa Book Depot
                    in 1956, beginning a new chapter for the family.
                  </p>
                </div>
              </div>

              <div
                className="story-item reveal reveal-up"
                style={{ "--reveal-delay": "250ms" }}
              >
                <span className="timeline-number">02</span>
                <div>
                  <h3>Carrying the Legacy</h3>
                  <h4>Mr. Jitender Pahwa</h4>
                  <p>
                    His son, Mr. Jitender Pahwa, continued his
                    father's journey, carrying forward the business
                    and its values of trust and dedication.
                  </p>
                </div>
              </div>

              <div
                className="story-item reveal reveal-up"
                style={{ "--reveal-delay": "400ms" }}
              >
                <span className="timeline-number">03</span>
                <div>
                  <h3>The Next Generation</h3>
                  <h4>A New Chapter</h4>
                  <p>
                    Today, the third generation has started helping
                    their father in the business, bringing fresh ideas
                    while continuing the family tradition.
                  </p>
                </div>
              </div>

            </div>

            <div className="story-footer reveal reveal-left">
              <strong>Since 1956</strong>
              <span>Rooted in tradition. Growing with generations.</span>
            </div>
          </div>

          {/* RIGHT SIDE - SHOP PHOTO */}
          <div className="story-image reveal reveal-right">
            <img
              src="/images/shop-photo.jpg"
              alt="Pahwa Book Depot"
              loading="lazy"
            />

            <div className="story-image-caption">
              <span>PAHWA BOOK DEPOT</span>
              <p>A family legacy since 1956</p>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact" id="contact">
        <p className="eyebrow reveal reveal-up">
          COME VISIT US
        </p>

        <h2 className="reveal reveal-up">
          We Would Love to Help You.
        </h2>

        <p className="reveal reveal-left">
          <MapPin size={18} />
          Main Bazaar, Buria, Yamunanagar, Haryana
        </p>

        <p className="reveal reveal-right">
          <Phone size={18} />
          <a href={`tel:+${PHONE}`}>+91 98962 40448</a>
        </p>

        <p className="reveal reveal-left">
          <Clock size={18} />
          Visit our store for products and services.
        </p>

        <div className="contact-buttons reveal reveal-up">
          <a href={`tel:+${PHONE}`} className="primary-btn">
            <Phone size={17} /> Call Us
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="whatsapp-btn"
          >
            <MessageCircle size={18} /> WhatsApp Us
          </a>
        </div>

        {/* GOOGLE MAP */}
        <div className="map-container reveal zoom-in">
          <iframe
            title="Pahwa Book Depot - Google Maps Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3449.793888241004!2d77.3554748755582!3d30.15730827486718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390efb39e195c38f%3A0xae2003f84026b3f4!2sPAHWA%20BOOK%20DEPOT!5e0!3m2!1sen!2sin!4v1797922017155!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </section>

      {/* PREMIUM FOOTER */}
      <footer className="main-footer">
        <div className="footer-container">

          {/* BRAND */}
          <div
            className="footer-brand reveal reveal-up"
            style={{ "--reveal-delay": "0ms" }}
          >
            <img
              src="/images/logo.jpg"
              alt="Pahwa Book Depot Logo"
              className="footer-logo"
              loading="lazy"
            />

            <p className="footer-tagline">
              Books • Knowledge • Progress
            </p>

            <p className="footer-description">
              Your trusted destination for books, stationery
              and printing services since 1956.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div
            className="footer-column reveal reveal-up"
            style={{ "--reveal-delay": "150ms" }}
          >
            <h3>Quick Links</h3>

            <a href="#home">› Home</a>
            <a href="#products">› Products</a>
            <a href="#brands">› Brands</a>
            <a href="#services">› Services</a>
            <a href="#about">› Our Story</a>
            <a href="#contact">› Contact</a>
          </div>

          {/* CONTACT DETAILS */}
          <div
            className="footer-column footer-contact reveal reveal-up"
            style={{ "--reveal-delay": "300ms" }}
          >
            <h3>Contact Us</h3>

            <p>
              <MapPin size={19} />
              Main Bazaar, Buria, Yamunanagar, Haryana
            </p>

            <p>
              <Phone size={19} />
              <a href={`tel:+${PHONE}`}>+91 98962 40448</a>
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="footer-whatsapp"
            >
              <MessageCircle size={20} />
              Chat on WhatsApp
              <ArrowRight size={17} />
            </a>
          </div>

          {/* STAY CONNECTED */}
          <div
            className="footer-column footer-connect reveal reveal-up"
            style={{ "--reveal-delay": "450ms" }}
          >
            <h3>Stay Connected</h3>

            <p>
              Have a question about our products or services?
              We would love to help.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="footer-contact-btn"
            >
              Get in Touch <ArrowRight size={17} />
            </a>

            <span className="footer-slogan">
              Learning Today. Leading Tomorrow.
            </span>
          </div>

        </div>

       {/* COPYRIGHT BAR */}
<div className="footer-bottom">
  <p>
    © 2026 Pahwa Book Depot. All Rights Reserved.
  </p>

  <span>Rooted in Tradition. Growing with Trust.</span>
</div>
</footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp"
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle size={27} />
      </a>
    </div>
  );
}

export default App;
