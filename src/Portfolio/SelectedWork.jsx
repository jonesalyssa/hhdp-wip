import React, { useState } from "react";
import { Link } from "react-router-dom";
import cowboyPreview from "../assets/previews/24.jpg";
import cowboy from "../assets/Social Media Graphics/24.png";
import powerPreview from "../assets/previews/26.jpg";
import power from "../assets/Social Media Graphics/26.png";
import solarPreview from "../assets/previews/27.jpg";
import solar from "../assets/Social Media Graphics/27.png";

// Use client only with permission. Concept work always carries a visible label.
// Add results only when verified. Other media types use a poster for the stack.
const projects = [
  {
    title: "Where power meets purpose",
    industry: "Electric infrastructure",
    challenge: "How do you make the scale of the grid visible in a single social post?",
    approach: "The transmission tower runs through the headline. Its steel lattice gives the viewer a sense of scale while the open sky leaves room for the message.",
    deliverables: "Vertical social graphic",
    media: { src: power, poster: powerPreview, alt: "A transmission tower framed by the words Where Power Meets Purpose." },
  },
  {
    title: "Powered by sunshine",
    industry: "Solar energy",
    challenge: "Connect a familiar technology to the reason a business might invest in it.",
    approach: "A close view of the panels anchors the piece. The headline introduces solar power in everyday language, then a short supporting line connects it to carbon emissions.",
    deliverables: "Vertical social graphic",
    media: { src: solar, poster: solarPreview, alt: "Solar panels below the headline Powered by sunshine for a brighter tomorrow." },
  },
  {
    title: "A Western portrait",
    industry: "Rural culture",
    challenge: "Give a portrait a sense of place and history without a long caption.",
    approach: "A torn newspaper edge, a pressed leaf and a weathered map surround the figure. The limited palette ties those fragments together and keeps the face in focus.",
    deliverables: "Digital collage",
    media: { src: cowboy, poster: cowboyPreview, alt: "Sepia cowboy portrait layered with newsprint and a leaf." },
  },
];

function ProjectMedia({ media }) {
  if (media.type === "video") {
    return (
      <video controls preload="none" poster={media.poster} aria-label={media.alt}>
        <source src={media.src} />
        {media.captions && <track kind="captions" srcLang="en" src={media.captions} default />}
      </video>
    );
  }
  return (
    <a href={media.src} target="_blank" rel="noopener noreferrer">

      <span>{media.label || "View full image"} (new tab)</span>
    </a>
  );
}

export default function SelectedWork({ ArrowIcon }) {
  const [current, setCurrent] = useState(0);
  const project = projects[current];
  const move = direction => setCurrent(i => (i + direction + projects.length) % projects.length);
  const designation = project.concept ? "Concept project" : project.client || "Alyssa Jones’ portfolio";

  return (
    <section className="studio" id="selected-work" aria-labelledby="work-heading">
      <div className="sampler" role="group" aria-label="Portfolio images"
        onKeyDown={event => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}>
        <button className="prints" aria-label="Show next project" onClick={() => move(1)}>
          {projects.map(({ media }, i) => (
            <span key={media.src} data-layer={(i - current + projects.length) % projects.length}>
              <img src={media.poster || media.src} loading="lazy" alt="" />
            </span>
          ))}
        </button>
        <div className="sampler-caption">
          <button aria-label="Previous project" onClick={() => move(-1)}><ArrowIcon /></button>
          <button aria-label="Next project" onClick={() => move(1)}><ArrowIcon /></button>
        </div>
      </div>
      <div className="project-copy">
        <h2 id="work-heading">Selected work</h2>
        <div aria-live="polite" aria-atomic="true">
          <span className="sr-only">{project.media.alt}</span>
          <p>{project.industry} · {designation}</p>
          <h3>{project.title}</h3>
          <p>{project.challenge}</p>
          <p>{project.approach}</p>
          <p><b>Format</b> · {project.deliverables}</p>
          {project.results && <p><b>Results</b> · {project.results}</p>}
        </div>
        <ProjectMedia media={project.media} />
        <Link className="work-link" to="/#contact">Discuss a similar project <ArrowIcon /></Link>
      </div>
    </section>
  );
}
