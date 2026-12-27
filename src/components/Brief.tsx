import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Copy,
  MessageCircle,
  LockKeyhole,
} from "lucide-react";
import { services, timelines, whatsappLink } from "../data/brief";
import { contactEmail } from "../data/founders";
import "./brief.css";

export function Draft() {
  const [step, setStep] = useState(0),
    [quick, setQuick] = useState(false);
  const [service, choose] = useState<number | null>(null),
    [features, select] = useState<string[]>([]),
    [timeline, schedule] = useState("");
  const [fields, update] = useState({
    business: "",
    goal: "",
    budget: "",
    name: "",
    phone: "",
    message: "",
  });
  const [consent, agree] = useState(false),
    [result, status] = useState("");
  const panel = useRef<HTMLFormElement>(null),
    changed = useRef(false);
  const current = service === null ? null : services[service];
  const { business, goal, budget, name, phone, message } = fields;
  const summary = quick
    ? message
    : [
        "Hello Binary Builds, I’d like to discuss a project.",
        "Project — " + current?.title,
        business.trim() && "Business — " + business.trim(),
        "Goal — " + goal.trim(),
        "Features — " + (features.join(", ") || "Open to suggestions"),
        "Budget — " + (budget.trim() || "Open to guidance"),
        "Timeline — " + (timeline || "To discuss"),
        name.trim() && "Name — " + name.trim(),
        phone.trim() && "WhatsApp — " + phone.trim(),
      ]
        .filter(Boolean)
        .join("\n");
  const share = whatsappLink(summary);
  function bind(field: keyof typeof fields) {
    return {
      value: fields[field],
      onChange: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
      ) => {
        update({ ...fields, [field]: e.target.value });
        status("");
        agree(false);
        e.target.setCustomValidity("");
      },
    };
  }
  function go(next: number) {
    changed.current = true;
    setStep(next);
    status("");
    agree(false);
  }
  useEffect(() => {
    if (changed.current) {
      panel.current?.querySelector("h2")?.focus({ preventScroll: true });
      panel.current?.scrollIntoView({ block: "nearest" });
    }
  }, [step, quick]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      status("Copied to clipboard. Nothing was sent.");
    } catch {
      status("Select the text and copy it manually. Nothing was sent.");
    }
  }
  const headings = [
    "What are you building?",
    "Scope & timing",
    "Review your brief",
  ];
  return (
    <section className="wrap brief">
      <div className="pitch">
        <div className="eyebrow">Work with us</div>
        <h1>
          Tell us about <em>your project.</em>
        </h1>
        <p>
          Start with the problem you want to solve. We’ll help you put your
          ideas into a clear project brief.
        </p>
        <button
          type="button"
          className="switchMode"
          onClick={() => {
            setQuick(!quick);
            go(step);
          }}
        >
          {quick ? "Build a project brief" : "Just write a message"}{" "}
          <ArrowRight size={16} />
        </button>
        <div className="post" aria-hidden="true">
          <div
            className="letter"
            style={{ "--step": step } as React.CSSProperties}
          >
            <div className="briefPaper">
              <img src="/brand/mark-light.svg" alt="" />
              <i />
              <i />
              <i />
            </div>
            <div className="fold" />
            <div className="flap" />
          </div>
        </div>
      </div>
      <form
        className="briefPanel"
        ref={panel}
        onSubmit={(e) => {
          e.preventDefault();
          if (!quick && step < 2) go(step + 1);
        }}
      >
        {!quick && (
          <div className="progressRow">
            Step 0{step + 1} / 03{" "}
            <div>
              {headings.map((v, i) => (
                <i key={v} className={i <= step ? "filled" : ""} />
              ))}
            </div>
          </div>
        )}
        <div className="briefContent" key={quick ? "message" : step}>
          <h2 tabIndex={-1}>{quick ? "Quick message" : headings[step]}</h2>
          {quick ? (
            <label>
              Your message
              <textarea
                rows={6}
                maxLength={1200}
                {...bind("message")}
                placeholder="Describe your project or collaboration idea…"
              />
            </label>
          ) : step === 0 ? (
            <>
              <fieldset>
                <legend className="sr-only">Project type</legend>
                <div className="options">
                  {services.map(({ title, icon: Icon }, i) => (
                    <label className="pick" key={title}>
                      <input
                        type="radio"
                        required
                        name="service"
                        checked={service === i}
                        onChange={() => {
                          choose(i);
                          select([]);
                        }}
                      />
                      <Icon size={19} />
                      {title}
                    </label>
                  ))}
                </div>
              </fieldset>
              <label>
                Your business <small>Optional</small>
                <input
                  maxLength={90}
                  placeholder="e.g. Interior design studio in Pune"
                  {...bind("business")}
                />
              </label>
              <label>
                What should people be able to do?
                <textarea
                  required
                  rows={3}
                  maxLength={500}
                  {...bind("goal")}
                  onBlur={(e) =>
                    e.target.setCustomValidity(
                      e.target.value.trim()
                        ? ""
                        : "Describe your goal in a few words.",
                    )
                  }
                  placeholder={
                    current?.example ||
                    "e.g. Browse our work and book a consultation online."
                  }
                />
              </label>
            </>
          ) : step === 1 ? (
            <>
              <fieldset>
                <legend>
                  Features <small>Choose any that apply</small>
                </legend>
                <div className="chips">
                  {[...current!.features, "Sign-in", "Payments"].map((f) => (
                    <button
                      type="button"
                      aria-pressed={features.includes(f)}
                      key={f}
                      onClick={() =>
                        select(
                          features.includes(f)
                            ? features.filter((x) => x !== f)
                            : [...features, f],
                        )
                      }
                    >
                      {features.includes(f) && <Check size={15} />}
                      {f}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label>
                Estimated budget <small>Optional</small>
                <input
                  {...bind("budget")}
                  maxLength={60}
                  placeholder="e.g. ₹50,000 or open to guidance"
                />
              </label>
              <fieldset>
                <legend>
                  When do you need it? <small>Optional</small>
                </legend>
                <div className="chips">
                  {timelines.map((t) => (
                    <button
                      type="button"
                      key={t}
                      aria-pressed={timeline === t}
                      onClick={() => schedule(timeline === t ? "" : t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>
            </>
          ) : (
            <>
              <div className="pair">
                <label>
                  Your name <small>Optional</small>
                  <input autoComplete="name" maxLength={60} {...bind("name")} />
                </label>
                <label>
                  WhatsApp number <small>Optional</small>
                  <input
                    type="tel"
                    autoComplete="tel"
                    maxLength={24}
                    placeholder="+91 …"
                    {...bind("phone")}
                    onChange={(e) => {
                      bind("phone").onChange(e);
                      const v = e.target.value.trim();
                      e.target.setCustomValidity(
                        !v ||
                          /^\+?[1-9]\d{7,14}$/.test(v.replace(/[ ()-]/g, ""))
                          ? ""
                          : "Include country code and 8–15 digits.",
                      );
                    }}
                  />
                </label>
              </div>
              <div className="summary">{summary}</div>
            </>
          )}
          {quick || step === 2 ? (
            <>
              <p className="hint">
                {share.direct
                  ? "Continue to the Binary Builds chat. Review the message in WhatsApp before sending."
                  : "A direct studio number isn’t configured. Copy your draft or select a trusted recipient in WhatsApp yourself."}{" "}
                {contactEmail && (
                  <a className="textLink" href={"mailto:" + contactEmail}>
                    {contactEmail}
                  </a>
                )}
              </p>
              <label className="consent">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => agree(e.target.checked)}
                />{" "}
                <span>
                  I agree to share these details with WhatsApp and be contacted
                  about this inquiry.{" "}
                  <Link
                    className="textLink"
                    to="/privacy"
                    target="_blank"
                    rel="noopener"
                  >
                    Privacy policy
                  </Link>
                </span>
              </label>
              <div className="briefActions">
                {!quick && (
                  <button type="button" onClick={() => go(1)}>
                    <ArrowLeft size={16} /> Edit
                  </button>
                )}
                <button type="button" disabled={!summary.trim()} onClick={copy}>
                  <Copy size={16} />
                  Copy {quick ? "message" : "brief"}
                </button>
                <button
                  type="button"
                  className="action primary"
                  disabled={!consent || !summary.trim()}
                  onClick={() => {
                    if (panel.current?.reportValidity())
                      window.open(share.url, "_blank", "noopener,noreferrer");
                  }}
                >
                  <MessageCircle />{" "}
                  {share.direct
                    ? "Continue on WhatsApp"
                    : "Choose WhatsApp chat"}
                </button>
              </div>
              <div role="status">{result}</div>
            </>
          ) : (
            <div className="briefActions">
              {step === 1 ? (
                <button type="button" onClick={() => go(0)}>
                  <ArrowLeft size={16} /> Back
                </button>
              ) : (
                <span>
                  <LockKeyhole size={14} />
                  Private until you share
                </span>
              )}
              <button
                className="action primary"
                type="submit"
                onClick={() => {
                  if (!step && !goal.trim())
                    panel.current
                      ?.querySelector("textarea")
                      ?.setCustomValidity("Describe your goal in a few words.");
                }}
              >
                {step ? "Review brief" : "Continue"}
                <ArrowRight />
              </button>
            </div>
          )}
        </div>
      </form>
    </section>
  );
}
