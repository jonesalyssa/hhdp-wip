import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { featured } from "./resourcesData";
import "./resources.css";

// Rotate the public carousel without reordering the subscriber library.
const start = Math.max(0, featured.findIndex(item => item.slug === "lithic-presentation"));
const slides = [...featured.slice(start), ...featured.slice(0, start)];

const endpoint = "/.netlify/functions/free-resource";
const signup = import.meta.env.VITE_NEWSLETTER_URL ||
  "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=lzGm_ZzN7EuY51zhBAZ1u1IJqLo2GH5OtllDFgnjS2lUNExOSTlYTUlHUFJNVkVQN1NGRk1XTUFVUS4u";

function Preview({ item }) {
  const [index, setIndex] = useState(0);
  const pages = item.previews;
  const page = pages[index];
  function turn(step) {
    setIndex((current) => (current + step + pages.length) % pages.length);
  }
  return (
    <article className="resource-entry" id={item.slug} tabIndex={-1}>
      <div
        role="group"
        aria-label={item.name + " " + item.format + " previews"}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") turn(-1);
          if (event.key === "ArrowRight") turn(1);
        }}
      >
        <div className="resource-frame">
          <img
            loading="lazy"
            src={
              item.privatePreview
                ? `${endpoint}?image=${item.id}&file=${page.file}`
                : `/resources/previews/${item.slug}/${page.file}`
            }
            alt={page.alt}
          />
        </div>
        <div className="resource-controls">
          <button
            type="button"
            disabled={pages.length < 2}
            aria-label={`Previous page of ${item.name} ${item.format}`}
            onClick={() => turn(-1)}
          >
            <ArrowLeft />
          </button>
          <span aria-live="polite" aria-atomic="true">
            {index + 1} / {pages.length} · {page.caption}
          </span>
          <button
            type="button"
            disabled={pages.length < 2}
            aria-label={`Next page of ${item.name} ${item.format}`}
            onClick={() => turn(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <h2>{item.name}</h2>
      <p>{item.format}</p>
      {item.url ? (
        <a className="work-link" href={item.url} rel="noreferrer" target="_blank">
          Open in Canva <ArrowRight />
        </a>
      ) : (
        <span>Template link coming soon</span>
      )}
    </article>
  );
}

function Gallery({ resources }) {
  const industries = [...new Set(resources.map((item) => item.industry))];
  const [industry, setIndustry] = useState("");
  const [format, setFormat] = useState("");
  const [query, setQuery] = useState("");
  const results = resources.filter(
    (item) =>
      (!format || item.format === format) &&
      (!industry || item.industry === industry) &&
      [item.name, item.industry, item.category, item.format]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <section aria-label="Templates">
      <div className="resource-filters" role="search">
        <label>
          Search templates
          <input
            type="search"
            value={query}
            placeholder="Name, topic or format"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label>
          Industry
          <select
            value={industry}
            onChange={(event) => setIndustry(event.target.value)}
          >
            <option value="">All industries</option>
            {industries.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label>
          Format
          <select
            value={format}
            onChange={(event) => setFormat(event.target.value)}
          >
            <option value="">All formats</option>
            {[...new Set(resources.map((item) => item.format))].map(
              (name) => (
                <option key={name}>{name}</option>
              ),
            )}
          </select>
        </label>
        <span role="status">
          {results.length} {results.length === 1 ? "template" : "templates"}
        </span>
      </div>
      <div className="resource-gallery">
        {results.map((item) => (
          <Preview key={item.id} item={item} />
        ))}
        {!results.length && (
          <button
            className="work-link"
            onClick={() => {
              setQuery("");
              setIndustry("");
              setFormat("");
            }}
          >
            Clear search and filters
          </button>
        )}
      </div>
    </section>
  );
}

function previewPath(item, index = 0) {
  return `/resources/previews/${item.slug}/${item.previews[index].file}`;
}

export default function Resources() {
  const [design, setDesign] = useState(0);
  const [page, setPage] = useState(0);
  const item = slides[design];
  const neighbor = (step) => (design + step + slides.length) % slides.length;

  function changeDesign(step) {
    setDesign(neighbor(step));
    setPage(0);
  }

  function turnPage(step) {
    setPage(current => (current + step + item.previews.length) % item.previews.length);
  }

  return (
    <main id="main" className="resources">
      <header className="template-showcase">
        <div className="showcase-copy">
          <h1>Free Canva Templates</h1>
          <p>
            Explore eight featured designs. Subscribers to Hill &amp; Haven
            Quarterly get free access to the full library of editable reports
            and presentations.
          </p>
          <div className="library-actions">
            <a className="work-link" href={signup}>
              Subscribe for free <ArrowRight />
            </a>
            <Link className="work-link" to="/resources/downloads">
              Enter the library <ArrowRight />
            </Link>
          </div>
        </div>
        <div className="showcase-viewer" role="group" aria-label="Featured template previews"
          onKeyDown={event => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              const step = event.key === "ArrowLeft" ? -1 : 1;
              if (event.target.closest(".showcase-pages")) turnPage(step);
              else changeDesign(step);
            }
          }}
        >
          <div className="showcase-scene" data-interior={page > 0}>
            <div className="showcase-monitor">
              <img src={previewPath(item, page)} alt={item.previews[page].alt} />
            </div>
            {[-1, 1].map(step => {
              const other = slides[neighbor(step)];
              return (
                <button key={step} className="showcase-print" type="button"
                  aria-label={`Preview ${other.name}`} onClick={() => changeDesign(step)}>
                  <img src={previewPath(other)} alt="" />
                </button>
              );
            })}
          </div>
          <div className="showcase-switch">
            <button type="button" aria-label="Previous template" onClick={() => changeDesign(-1)}><ArrowLeft /></button>
            <div aria-live="polite" aria-atomic="true">
              <h2>{item.name}</h2>
              <span>{item.format} · {design + 1} of {slides.length}</span>
            </div>
            <button type="button" aria-label="Next template" onClick={() => changeDesign(1)}><ArrowRight /></button>
          </div>
          <div className="showcase-pages">
            {item.previews.map((entry, index) => (
              <button key={entry.file} type="button" aria-pressed={index === page}
                onClick={() => setPage(index)}>{entry.caption}</button>
            ))}
          </div>
          <Link className="work-link" to={`/resources/downloads?resource=${item.slug}`}
            aria-label={`Unlock template: ${item.name}`}>
            <span>Unlock template</span> <ArrowRight />
          </Link>
        </div>
      </header>
      <aside>
        <h2>Need a custom design?</h2>
        <p>
          We can tailor the writing, imagery and layout to your brand and
          audience.
        </p>
        <Link className="work-link" to="/#contact">
          Work with Hill &amp; Haven <ArrowRight />
        </Link>
      </aside>
    </main>
  );
}

async function libraryRequest(body, signal) {
  const response = await fetch(endpoint, {
    signal,
    cache: "no-store",
    ...(body && {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  });
  if (response.status === 401 || response.status === 204) return null;
  if (response.status === 403)
    throw new Error("Check the password in your welcome email and try again.");
  if (
    !response.ok ||
    !response.headers.get("content-type")?.includes("application/json")
  ) {
    throw new Error(
      "Library access is not available yet. You can still browse the previews.",
    );
  }
  return response.json();
}

export function Downloads() {
  const [params] = useSearchParams();
  const selected = params.get("resource") ?? params.get("collection");
  const [items, setItems] = useState(null);
  const [pending, setPending] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    libraryRequest(null, controller.signal)
      .then(setItems)
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setPending(false);
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (items?.some((item) => item.slug === selected)) {
      const card = document.getElementById(selected);
      card?.focus();
      card?.scrollIntoView({ block: "start" });
    }
  }, [items, selected]);

  async function submit(event) {
    event.preventDefault();
    const body = items
      ? { logout: true }
      : { password: event.currentTarget.elements.password.value };
    event.currentTarget.reset();
    setPending(true);
    setError("");
    try {
      setItems(await libraryRequest(body));
    } catch (err) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <main id="main" className="resources">
      <header>
        <Link className="work-link" to="/resources">
          <ArrowLeft /> Featured previews
        </Link>
        <h1>Free template library</h1>
        {!items && (
          <p>
            Enter the password from your Hill &amp; Haven Quarterly welcome
            email to unlock the full library.
          </p>
        )}
        <form className="library-access" onSubmit={submit}>
          {!items && (
            <label className="form-field">
              Library password
              <input
                required
                type="password"
                name="password"
                autoComplete="current-password"
              />
            </label>
          )}
          <button className="work-link" disabled={pending}>
            {pending
              ? "Please wait…"
              : items
                ? "Lock library"
                : "Unlock library"}{" "}
            <ArrowRight />
          </button>
        </form>
        {error && <p role="alert">{error}</p>}
        {!items && (
          <p>
            <a href={signup}>Subscribe for free</a>
          </p>
        )}
      </header>
      {items && <Gallery resources={items} />}
    </main>
  );
}
