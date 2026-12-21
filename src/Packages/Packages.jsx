import React, { useRef, useState } from "react";
import ContactFields from "../ContactFields";
import { sendInquiry } from "../inquiry";
import "./Packages.css";

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const engagements = [
  {
    name: "Focused Projects",
    audience: "You have a specific milestone and need a team to see it through.",
    value: "Give investors, buyers or community members the information they need before a key decision.",
    capabilities: "Investor presentations, project websites, public meeting exhibits and technical fact sheets.",
    model: "We define the scope, review dates and final handoff together for one project.",
    question: "What needs to be ready, who will use it and when?",
  },
  {
    name: "Creative Partnerships",
    audience: "Your team sets the strategy and needs steady creative support.",
    value: "Keep recurring communications on schedule and consistent across departments, even when requests overlap.",
    capabilities: "Corporate reports, field video, digital campaigns, sales presentations and print materials.",
    model: "A monthly retainer reserves production time. We set priorities together on a shared calendar.",
    question: "What does your team produce regularly, and where do you need extra capacity?",
  },
  {
    name: "Leadership Partnerships",
    audience: "Your leadership team needs guidance on what to communicate, when and to whom.",
    value: "Give leadership and field teams a shared message as projects move through permitting, construction or operations.",
    capabilities: "Stakeholder planning, executive briefings, policy communications and community updates.",
    model: "An ongoing retainer combines strategic advice and production, with regular reviews alongside leadership.",
    question: "Which decision or project milestone is coming up, and whose support matters most?",
  },
];

const objectives = [
  "Explain a technical project", "Reach prospective buyers", "Prepare for investor meetings",
  "Update stakeholders", "Modernize our brand", "Extend our internal team", "Another objective",
];
const undecided = "Let’s discuss the options";
const steps = ["Engagement", "Project priorities", "Contact details"];

function Choices({ title, options, selected, onChange }) {
  return (
    <fieldset className="choices">
      <legend>{title} <small>Select all that apply</small></legend>
      <div>
        {options.map(option => (
          <label key={option}>
            <input type="checkbox" checked={selected.includes(option)}
              onChange={event => onChange(event.target.checked
                ? [...selected, option] : selected.filter(item => item !== option))} />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Engagements({ services }) {
  const [step, setStep] = useState(0);
  const [type, setType] = useState("");
  const [areas, setAreas] = useState([]);
  const [goals, setGoals] = useState([]);
  const [timing, setTiming] = useState("");
  const [basis, setBasis] = useState("");
  const [budget, setBudget] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState("idle");
  const heading = useRef(null);
  const alert = useRef(null);
  const pending = status === "sending";
  const engagement = engagements.find(item => item.name === type);
  const plannedBudget = basis && basis !== undecided;
  const summary = {
    engagement: type,
    services: areas.join(", "),
    objectives: goals.join(", "),
    budget: plannedBudget ? basis + " · " + budget.trim() : basis,
    timeline: timing,
  };

  function goTo(next) {
    setStatus("idle");
    setStep(next);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "start" });
    });
  }

  function showError(message) {
    setStatus(message);
    requestAnimationFrame(() => alert.current?.focus());
  }

  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    if (step === 0) return goTo(1);
    if (step === 1) {
      if (!areas.length) return showError("Choose a service area or select help deciding.");
      if (!goals.length) return showError("Select at least one project objective.");
      if (plannedBudget && !budget.trim()) return showError("Enter a budget range or choose to discuss it.");
      return goTo(2);
    }
    const data = new FormData(event.currentTarget);
    for (const [key, value] of Object.entries(summary)) data.set(key, value);
    data.set("message", [
      type, "Services: " + summary.services, "Objectives: " + summary.objectives,
      "Budget: " + summary.budget, "Timeline: " + timing, notes.trim(),
    ].filter(Boolean).join("\n"));
    setStatus("sending");
    try {
      await sendInquiry(data);
      goTo(3);
    } catch {
      showError("We couldn’t confirm submission. Your details are still here. Retry or email us directly.");
    }
  }

  return (
    <main className="engagements" id="main" tabIndex={-1}>
      <header className="engage-intro">
        <h1>Build Your Engagement</h1>
        <section className="engage-process" aria-labelledby="process-heading">
          <h2 id="process-heading">How it works</h2>
          <ol>
            <li><strong>Share your goals.</strong> The questions below guide you through the support you need, your budget and your timeline.</li>
            <li><strong>Meet with us.</strong> On a preliminary call, we’ll talk through your priorities and clarify the scope of work.</li>
            <li><strong>Review your proposal.</strong> We’ll prepare a proposal outlining the recommended approach, deliverables, schedule and fees.</li>
            <li><strong>Decide whether to move forward.</strong> If you sign the engagement agreement, the proposal is complimentary.</li>
          </ol>
        </section>
      </header>
      <div className="engage-body">
        {step === 3 ? (
          <div role="status">
            <h2 ref={heading} tabIndex={-1}>Thank you for the introduction.</h2>
            <p>Your inquiry was submitted. We’ll reach out to schedule a preliminary call before preparing your proposal.</p>
          </div>
        ) : (
          <form name="hill-haven-contact" method="POST" data-netlify="true" onSubmit={submit}
            onChange={() => { if (!pending) setStatus("idle"); }}>
            <input type="hidden" name="form-name" value="hill-haven-contact" />
            <ol className="engage-progress" aria-label="Inquiry progress">
              {steps.map((title, index) => (
                <li key={title} aria-current={index === step ? "step" : undefined}>
                  {index < step ? (
                    <button type="button" disabled={pending} onClick={() => goTo(index)}
                      aria-label={`Edit ${title.toLowerCase()}`}>{index + 1}. {title}</button>
                  ) : `${index + 1}. ${title}`}
                </li>
              ))}
            </ol>
            <h2 ref={heading} tabIndex={-1}>
              {["How can we work together?", "What are you planning?", "Who should we contact?"][step]}
            </h2>
            <fieldset hidden={step !== 0} disabled={step !== 0}>
              <legend className="sr-only">Choose one engagement type</legend>
              <div className="engage-options">
                {engagements.map(item => (
                  <label className="engage-option" key={item.name}>
                    <input type="radio" name="engagement" value={item.name} checked={type === item.name}
                      onChange={() => setType(item.name)} required />
                    <strong>{item.name}</strong>
                    <span>{item.audience}</span>
                    <span>{item.value}</span>
                    <span><b>Typical work</b><br />{item.capabilities}</span>
                    <span>{item.model}</span>
                  </label>
                ))}
              </div>
              <label className="unsure">
                <input type="radio" name="engagement" checked={type === undecided} value={undecided}
                  onChange={() => setType(undecided)} />
                I’d like guidance on the right engagement.
              </label>
            </fieldset>

            <fieldset hidden={step !== 1} disabled={step !== 1}>
              <legend className="sr-only">Project priorities</legend>
              <div className="engage-fields">
                <Choices title="Service areas" options={[...services.map(service => service.name), "Help me decide"]}
                  selected={areas} onChange={setAreas} />
                <Choices title="Project objectives" options={objectives} selected={goals} onChange={setGoals} />
                <div className="form-row">
                  <label className="form-field">Anticipated budget
                    <select required value={basis} onChange={event => setBasis(event.target.value)}>
                      <option value="">Choose how to share your budget</option>
                      <option>Overall project budget</option>
                      <option>Monthly budget</option>
                      <option>{undecided}</option>
                    </select>
                  </label>
                  <label className="form-field">Preferred start
                    <select required value={timing} onChange={event => setTiming(event.target.value)}>
                      <option value="">Choose a timeline</option>
                      <option>As soon as possible</option>
                      <option>Within a month</option>
                      <option>In 1–3 months</option>
                      <option>More than 3 months from now</option>
                      <option>Flexible</option>
                    </select>
                  </label>
                </div>
                {plannedBudget && (
                  <label className="form-field">{basis} · amount or range, including currency
                    <input required value={budget} onChange={event => setBudget(event.target.value)} maxLength={100} />
                  </label>
                )}
                <label className="form-field">
                  {engagement?.question || "What would you like us to help you figure out?"} (optional)
                  <textarea name="message" rows={3} value={notes} onChange={event => setNotes(event.target.value)} placeholder="Share any background that would help us prepare for our call." />
                </label>
              </div>
            </fieldset>

            <div hidden={step !== 2}>
              <div className="engage-review">
                <dl>
                  {Object.entries(summary).map(([key, value]) => (
                    <React.Fragment key={key}><dt>{key}</dt><dd>{value}</dd></React.Fragment>
                  ))}
                  {notes.trim() && <><dt>Additional context</dt><dd>{notes}</dd></>}
                </dl>
                <div className="engage-fields">
                  <p>Review your priorities before sending. We’ll use these details to prepare for a preliminary call. You’ll decide whether to proceed after reviewing our proposal.</p>
                  <p>* Required fields</p>
                  <fieldset disabled={step !== 2 || pending}><ContactFields /></fieldset>
                </div>
              </div>
            </div>
            {status !== "idle" && !pending && <p ref={alert} role="alert" tabIndex={-1}>{status}</p>}
            <div className="engage-actions">
              {step > 0 && <button type="button" onClick={() => goTo(step - 1)} disabled={pending}>Back</button>}
              <button className="contact-submit" type="submit" disabled={pending}>
                {pending ? "Sending…" : ["Continue to priorities", "Continue to contact", "Send inquiry"][step]}
                <ArrowIcon />
              </button>
            </div>
          </form>
        )}
        <p className="engage-email">Prefer email? <a href="mailto:alyssa@hillhavendigital.com">alyssa@hillhavendigital.com</a></p>
      </div>
    </main>
  );
}
