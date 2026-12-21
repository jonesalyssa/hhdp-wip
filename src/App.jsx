import React, { useState } from "react";
import Cemetery from "./Publications/Cemetery/Cemetery";
import Reclamation from "./Publications/Reclamation/Reclamation";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Outlet,
  Navigate,
  useLocation,
} from "react-router-dom";

import "./App.css";
import Resources, { Downloads } from "./Resources/Resources";
import { featured } from "./Resources/resourcesData";
import { pages } from "./pages";
import homeHtml from "../index.html?raw";

import Engagements from "./Packages/Packages";
import ContactFields from "./ContactFields";
import { sendInquiry } from "./inquiry";
// import SelectedWork from "./Portfolio/SelectedWork";

import brandMark from "./assets/HHCircle.png";

import creative from "./assets/CreativeDirection.png";
import digital from "./assets/Content.png";
import writing from "./assets/Comms.png";
import video from "./assets/Video.png";
import web from "./assets/Web.png";
import print from "./assets/Print.png";
const services = [
  {
    name: "Corporate identity",
    src: creative,
    slogan: "Modernize your brand",
    description:
      "When your company has outgrown its original identity, we update your logo, messaging and design standards so proposals, reports and site signage tell the same story.",
  },
  {
    name: "Technical communications",
    src: writing,
    slogan: "Explain the project",
    description:
      "We work with your technical team to turn reports and field notes into project fact sheets, public meeting materials and stakeholder updates.",
  },
  {
    name: "Web development",
    src: web,
    slogan: "Show what you can do",
    description:
      "Give prospective buyers a way to evaluate your experience. We build websites with clear service descriptions, project profiles and a direct path to your team.",
  },
  {
    name: "Visual storytelling",
    src: video,
    slogan: "Take people on site",
    description:
      "We combine interviews, field footage and technical graphics to show how an operation works for people who may never visit it.",
  },
  {
    name: "Business development",
    src: print,
    slogan: "Prepare for the next pitch",
    description:
      "We shape project experience and technical qualifications into capability statements, investor presentations and print materials for meetings and trade shows.",
  },
  {
    name: "Ongoing partnerships",
    src: digital,
    slogan: "Extend your team",
    description:
      "A monthly retainer gives your team regular writing, design and production support for company news, association publications and project milestones.",
  },
];

const industries = [
  {
    title: "Mineral exploration & mining",
    image: creative,
    description:
      "A drilling update needs to tell investors what changed. We pair a map of the latest drill holes with a plain-language summary of what the results show and what your team plans to test next.",
  },
  {
    title: "Engineering & field services",
    image: web,
    description:
      "When a buyer asks whether you’ve handled similar site conditions, a project profile can answer that question. We bring together field photos, equipment specifications and your engineers’ account of the work.",
  },
  {
    title: "Energy & infrastructure",
    image: video,
    description:
      "Before a transmission project breaks ground, landowners want to know where crews will work and when. We turn route maps and construction schedules into meeting exhibits and project updates.",
  },
  {
    title: "Environmental services & reclamation",
    image: digital,
    description:
      "A reclaimed site can take years to tell its story. We match repeat photography with monitoring data to show how vegetation, drainage and land use change over time.",
  },
  {
    title: "Trade associations",
    image: writing,
    description:
      "When a proposed rule changes, members need to know how it could affect their operations. We develop member briefings, talking points and public fact sheets from your policy team’s analysis.",
  },
];

function Industries() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(true);
  return (
    <section
      id="industries"
      className="industry-section"
      aria-labelledby="industries-title"
    >
      <div className="industry-art">
        <h2 id="industries-title">Industries we serve</h2>
        <img src={industries[active].image} alt="" loading="lazy" />
      </div>
      <div className="industry-list">
        {industries.map(({ title, description }, index) => (
          <div key={title}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded && index === active}
                aria-controls={`industry-${index}`}
                onClick={() => {
                  setExpanded(index !== active || !expanded);
                  setActive(index);
                }}
              >
                {title}
                <span aria-hidden="true">
                  {expanded && index === active ? "−" : "+"}
                </span>
              </button>
            </h3>
            <p id={`industry-${index}`} hidden={!expanded || index !== active}>
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

const newsDate = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});
const latestNews = [
  {
    date: "2026-10-30",
    title: "Reclamation, Reuse, and the Resurrection of American Landscapes",
    excerpt:
      "From Appalachian folklore and abandoned mining communities to hydroelectric power and public recreation, a look at how landscapes can find new purpose.",
    url: "/reclamation-reuse-resurrection",
  },
  {
    date: "2026-10-23",
    title: "What the Dead Can Teach Us About Land Management",
    excerpt:
      "How America's historic cemeteries became unexpected spaces for conservation, biodiversity, and public land management.",
    url: "/what-the-dead-can-teach-us",
  },

  {
    publication: "RealClear Energy",

    date: "2026-10-14",

    title: "I'm an Environmentalist, and I Won't Abandon Coal",

    excerpt:
      "A perspective on responsible coal production, conservation, and the future of natural resource management.",

    url: "https://www.realclearenergy.org/articles/2026/10/14/im_an_environmentalist_and_i_wont_abandon_coal_1211731.html",
  },
]
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 3);

const sections = [
  ["/#services", "Services"],
  ["/#industries", "Industries"],
  ["/#about", "About"],
  ["/#work", "News"],
  ["/resources", "Free Templates"],
  ["/#contact", "Contact"],
  ["/engagements", "Start a Project"],
];

function SectionLinks() {
  const { pathname, hash } = useLocation();
  return sections.map(([to, title]) => (
    <Link key={to} to={to}
      aria-current={pathname + hash === to ? (hash ? "location" : "page") : undefined}
    >
      {title}
    </Link>
  ));
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="arrow-icon"
      fill="none"
    >
      <path d="M5 12h13" stroke="currentColor" strokeWidth="1.7" />

      <path
        d="m13 6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

// ==========================================

// HOME PAGE

// ==========================================

function TemplateBanner() {
  return (
    <Link className="template-banner" to="/resources">
      <span className="banner-covers" aria-hidden="true">
        {featured.slice(0, 3).map(item => (
          <img key={item.id} src={`/resources/previews/${item.slug}/cover.webp`} alt="" />
        ))}
      </span>
      <em>New!</em>
      <span>Free templates</span>
      <ArrowIcon />
    </Link>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  React.useEffect(() => setMenuOpen(false), [location]);
  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (menuOpen && event.key === "Escape") {
          setMenuOpen(false);
          event.currentTarget.querySelector(".menu-toggle").focus();
        }
      }}
    >
      <Link
        className="brand"
        to="/"
        aria-label="Hill & Haven home"
        onClick={() => setMenuOpen(false)}
      >
        <span className="brand-mark">
          <img src={brandMark} alt="" />
        </span>

        <span className="brand-name">Hill & Haven</span>
      </Link>

      <Link
        className="compact-engagement"
        to="/engagements"
        onClick={() => setMenuOpen(false)}
      >
        Start a Project
      </Link>

      {/* HAMBURGER BUTTON */}

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}
      </button>

      {/* NAVIGATION */}

      <div
        id="primary-navigation"
        className={`nav-wrapper ${menuOpen ? "nav-open" : ""}`}
      >
        <nav
          className="desktop-nav"
          aria-label="Primary navigation"
          onClick={() => setMenuOpen(false)}
        >
          <SectionLinks />
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <div className="footer-brand">
          <img src={brandMark} alt="" />

          <span>Hill & Haven</span>
        </div>

        <a className="footer-email" href="mailto:alyssa@hillhavendigital.com">
          alyssa@hillhavendigital.com
        </a>
        {/* SOCIAL LINKS */}

        <div className="footer-socials">
          {/* INSTAGRAM */}

          <a
            href="https://instagram.com/hillhaven.jsx"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" />

              <circle cx="12" cy="12" r="4" />

              <circle
                cx="17.5"
                cy="6.5"
                r="1"
                fill="currentColor"
                stroke="none"
              />
            </svg>
          </a>

          {/* LINKEDIN */}

          <a
            href="https://www.linkedin.com/company/hill-and-haven-digital-production-llc/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="3" />

              <path d="M7 10v7" />

              <path d="M7 7v.01" />

              <path d="M11 17v-7" />

              <path d="M11 13a3 3 0 0 1 6 0v4" />
            </svg>
          </a>
        </div>
      </div>

      <div className="footer-meta">
        <p>Hill and Haven Digital Production LLC</p>

        <p>Operating as Hill & Haven</p>
      </div>

      <nav className="footer-links" aria-label="Footer navigation">
        <Link to="/">Home</Link>
        <SectionLinks />
      </nav>
    </footer>
  );
}

const homeMetadata = new DOMParser().parseFromString(homeHtml, "text/html");

function SiteLayout() {
  const masthead = React.useRef(null);
  React.useLayoutEffect(() => {
    const bar = masthead.current;
    const root = document.documentElement;
    const measure = () => root.style.setProperty("--masthead-height", bar.offsetHeight + "px");
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--masthead-height");
    };
  }, []);
  const location = useLocation();
  React.useEffect(() => {
    const slug = location.pathname
      .split("/")
      .filter(Boolean)
      .join("/")
      .toLowerCase();
    const page = pages.find((entry) => entry.slug === slug);
    document.title = page ? page.title + " | Hill & Haven" : homeMetadata.title;
    const url = "https://hillhavendigital.com/" + (page?.slug || "");
    document.querySelector('link[rel="canonical"]').href = url;
    for (const tag of document.querySelectorAll(
      'meta[name="description"],meta[property^="og:"],meta[name^="twitter:"]',
    )) {
      const key = (tag.name || tag.getAttribute("property")).split(":").pop();
      if (key === "description")
        tag.content =
          page?.description ||
          homeMetadata.querySelector('meta[name="description"]').content;
      if (key === "title") tag.content = page?.title || homeMetadata.title;
      if (key === "url") tag.content = url;
      if (key === "type" && tag.getAttribute("property") === "og:type")
        tag.content = page ? page.type || "article" : "website";
    }
    document.querySelector('meta[name="robots"]')?.remove();
    if (page?.noindex) {
      const robots = document.createElement("meta");
      robots.name = "robots";
      robots.content = "noindex, nofollow";
      document.head.append(robots);
    }
  }, [location.pathname]);
  React.useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      let active = true;
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (!target) return;
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        target.scrollIntoView();
        // Web fonts can change the height of sections above the destination.
        const initialScroll = window.scrollY;
        document.fonts.ready.then(() => {
          if (active && window.scrollY === initialScroll) target.scrollIntoView();
        });
      });
      return () => {
        active = false;
        cancelAnimationFrame(frame);
      };
    }
    window.scrollTo(0, 0);
  }, [location.key, location.pathname, location.hash]);
  return (
    <div className="site-shell">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="site-masthead" ref={masthead}>
        {!location.pathname.startsWith("/resources") && <TemplateBanner />}
        <SiteHeader />
      </div>
      <Outlet />
      <SiteFooter />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/downloads" element={<Downloads />} />
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Navigate replace to="/" />} />
          <Route
            path="/engagements"
            element={<Engagements services={services} />}
          />
          <Route
            path="/packages"
            element={<Navigate replace to="/engagements" />}
          />
          <Route path="/what-the-dead-can-teach-us" element={<Cemetery />} />
          <Route
            path="/reclamation-reuse-resurrection"
            element={<Reclamation />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

function Home() {
  const [formStatus, setFormStatus] = useState("idle");

  // ========================================

  // NETLIFY CONTACT FORM

  // ========================================

  const handleContactSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    setFormStatus("sending");
    try {
      await sendInquiry(new FormData(form));
      form.reset();

      setFormStatus("success");
    } catch (error) {
      console.error("Netlify contact form error:", error);

      setFormStatus("error");
    }
  };

  return (
    <main className="home" id="main" tabIndex={-1}>
      <section className="cover">
        <h1>
          The Creative Resource <em>for</em>
          <br /> Natural Resource Industries.
        </h1>
        <div className="cover-copy">
          <p>
            Hill & Haven helps teams with the natural resource industry earn the
            confidence of investors, buyers and communities, using policy
            experience, sharp writing, design and web development.
          </p>
          <div className="cover-actions">
            <Link className="work-link" to="/engagements">
              Command Your Standing <ArrowIcon />
            </Link>
            {/* <Link to="/#selected-work">Explore Our Work</Link> */}
          </div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading">
          <h2>Put your creative investment to work.</h2>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article
              className="service-card"
              key={service.name}
              style={{
                "--service-image": `url("${service.src}")`,
              }}
            >
              <h3>{service.slogan}</h3>

              <p>{service.description}</p>

              <div className="service-line" />
            </article>
          ))}
        </div>
        <Link className="work-link engagement-link" to="/engagements">
          Explore our services and partnerships <ArrowIcon />
        </Link>
      </section>

      <Industries />

      {/* <SelectedWork ArrowIcon={ArrowIcon} /> */}

      <section className="news-section" id="work">
        <h2>In the News</h2>
        <div className="news-grid">
          {latestNews.map((article) => (
            <a className="story" key={article.url} href={article.url}>
              <time dateTime={article.date}>
                {newsDate.format(new Date(article.date))}
              </time>
              <div>
                <h3>{article.title}</h3>
                {article.publication && <span>{article.publication}</span>}
                <p>{article.excerpt}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="about" className="founder">
        <div>
          <h2>We know the ground you work on.</h2>
          <p>
            We built Hill &amp; Haven because we were tired of seeing
            extraordinary work represented by ordinary creative.
          </p>
        </div>
        <div>
          <h3>We know the industry from the inside.</h3>
          <p>
            Our background is in natural resource policy, advocacy and creative
            production. We've worked in the conversations surrounding energy,
            mining, agriculture, land management, and rural economies. We
            understand the people doing the work, the communities that depend on
            it and the audiences you need to reach.
          </p>
          <p>
            That experience shapes everything we produce, from an annual report
            to a website to a film shot in the field.
          </p>
          <p>
            You shouldn't have to teach your creative partner why your industry
            matters.
          </p>
          <Link className="work-link" to="/#contact"></Link>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner">
          <div className="contact-heading">
            <h2>Build Your Advantage</h2>
            <p>
              Where is your current creative presence falling short? Whether you
              are pursuing new business, preparing for a major project milestone
              or establishing a stronger industry presence, we want to
              understand your objectives and help you make the most of your
              investment.
            </p>
            <Link className="work-link" to="/engagements">
              Build Your Advantage <ArrowIcon />
            </Link>
            <a href="mailto:alyssa@hillhavendigital.com">
              alyssa@hillhavendigital.com
            </a>
          </div>
          {/* NETLIFY FORM */}

          <form
            className="contact-form"
            name="hill-haven-contact"
            method="POST"
            data-netlify="true"
            onSubmit={handleContactSubmit}
          >
            <input type="hidden" name="form-name" value="hill-haven-contact" />

            <p className="required-note">* Required fields</p>

            <ContactFields />

            {/* MESSAGE */}

            <div className="form-field">
              <label htmlFor="contact-message">Project description *</label>

              <textarea
                id="contact-message"
                name="message"
                rows="6"
                placeholder="Tell us about your business and what you want to accomplish."
                required
              />
            </div>

            {/* SUBMIT */}

            <button
              className="contact-submit"
              type="submit"
              disabled={formStatus === "sending"}
            >
              {formStatus === "sending" ? "Sending..." : "Send Message"}

              <ArrowIcon />
            </button>

            {/* SUCCESS */}

            {formStatus === "success" && (
              <p className="form-feedback" role="status">
                Thank you for reaching out to Hill & Haven.
              </p>
            )}

            {/* ERROR */}

            {formStatus === "error" && (
              <p className="form-feedback" role="alert">
                We couldn’t confirm submission. Please try again or email Alyssa
                directly.
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}
