import {
  ArrowUpRight,
  ArrowRight,
  BrainCircuit,
  Cloud,
  Smartphone,
  Globe,
  Gamepad2,
  Workflow,
  Microscope,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { founders } from "../data/founders";
import { safeUrl, products } from "../data/products";
import { useState } from "react";
import { Plus } from "lucide-react";
import { Picture, Badge } from "./Portfolio";
const focusAreas = [
  [
    "Artificial intelligence",
    "ResumeCraft AI applies language tools to a practical task, helping people describe their experience in a resume.",
    BrainCircuit,
  ],
  [
    "SaaS platforms",
    "We design tools that bring related tasks together, from drafting a resume to managing a career.",
    Cloud,
  ],
  [
    "Mobile applications",
    "We focus on quick, one-handed interactions for everyday tasks such as calculations.",
    Smartphone,
  ],
  [
    "Web technologies",
    "We build responsive web interfaces with accessible navigation and reusable components.",
    Globe,
  ],
  [
    "Gaming & simulation",
    "Raw Torque: Offroad explores how terrain shapes the experience of driving.",
    Gamepad2,
  ],
  [
    "Digital productivity",
    "FlowCalc keeps earlier calculations close at hand so you can revisit the steps behind a result.",
    Workflow,
  ],
  [
    "Industry solutions",
    "RegIntel focuses on the information needs of pharmaceutical regulatory teams.",
    Microscope,
  ],
] as const;
export function Domains() {
  return (
    <section className="wrap section split focusGroup">
      <div>
        <div className="eyebrow">Technology</div>
        <h2>Areas of focus</h2>
      </div>
      <div className="disciplines">
        {focusAreas.map(([title, desc, Icon]) => (
          <details name="areas" key={title}>
            <summary>
              <Icon size={21} />
              {title}
              <Plus size={18} />
            </summary>
            <p>{desc}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
const steps = [
  [
    "Think",
    "We start with a task people find difficult. Research and early sketches help us decide what to simplify.",
  ],
  [
    "Build",
    "Design and engineering come together in a working prototype. We test the details, from the first interaction to the most complex workflow.",
  ],
  [
    "Evolve",
    "We follow how people use the product and refine the parts that still get in their way.",
  ],
];
function Structure({ step }: { step: number }) {
  return (
    <div className="structure" aria-hidden="true">
      <div className={"assembly phase" + step}>
        {Array.from({ length: 27 }, (_, i) => {
          const x = (i % 3) - 1,
            y = (Math.floor(i / 3) % 3) - 1,
            z = Math.floor(i / 9) - 1;
          const spread = step === 0 ? 1.44 : 1.04;
          const angle = step === 2 ? y * 36 : 0;
          return (
            <div
              className="voxel"
              key={i}
              style={{
                transform:
                  "rotateY(" +
                  angle +
                  "deg) translate3d(" +
                  x * spread +
                  "em," +
                  y * (step === 2 ? 1.6 : spread) +
                  "em," +
                  z * spread +
                  "em)",
              }}
            >
              {Array.from({ length: 6 }, (_, n) => (
                <i key={n} />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
export function Philosophy() {
  const [step, select] = useState(0);
  return (
    <section className="wrap section process">
      <div className="processPanel">
        <Structure step={step} />
        <div className="processCopy">
          <div className="eyebrow">Our approach</div>
          <h2 className="sr-only">Think. Build. Evolve</h2>
          {steps.map(([title, body], i) => (
            <div key={title}>
              <h3>
                <button
                  onClick={() => select(i)}
                  aria-expanded={step === i}
                  aria-controls={"stage" + i}
                >
                  <span>0{i + 1}</span>
                  {title}
                  <ArrowRight />
                </button>
              </h3>
              <div
                className="explanation"
                id={"stage" + i}
                aria-hidden={step !== i}
              >
                <p>{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Roadmap() {
  return (
    <section className="wrap section split">
      <div>
        <div className="eyebrow">Product roadmap</div>
        <h2>Development focus</h2>
        <p>
          Explore the focus of each product. Release plans have yet to be
          announced.
        </p>
      </div>
      <div className="roadList">
        {products.map((p) => (
          <Link key={p.slug} className="row" to={"/products/" + p.slug}>
            <Badge product={p} />
            <div>
              {p.name}
              <p>{p.features[0]}</p>
            </div>
            <ArrowUpRight />
          </Link>
        ))}
        <Link to="/updates" className="textLink mt-6">
          Company updates <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
export function Story() {
  return (
    <section id="story" tabIndex={-1} className="wrap section split">
      <div>
        <div className="eyebrow">Our story</div>
        <h2>About Binary Builds</h2>
      </div>
      <div className="storyText">
        <p>
          Binary Builds began with a shared ambition between two friends to
          design and build digital products of their own.
        </p>
        <p>
          We chose a studio model so each product could have its own identity
          and audience. A calculator, a career platform and an off-road game all
          ask different things of us. That variety is part of why we started.
        </p>
      </div>
    </section>
  );
}
export function Founders() {
  return (
    <section className="wrap section">
      <h2>Founders</h2>
      <div className="grid sm:grid-cols-2 gap-5 mt-9">
        {founders.map((f, i) => (
          <article className="founder" key={i}>
            <div className="avatar">
              <Picture
                src={f.photo}
                alt={f.name}
                fallback={<UserRound size={32} />}
              />
            </div>
            <div>
              <h3>{f.name || f.title + " 0" + (i + 1)}</h3>
              {f.name && <span>{f.title}</span>}
              <p>{f.bio || "Biography to be added."}</p>
              {f.skills?.join(" · ")}
              <div className="flex gap-4 flex-wrap">
                {Object.entries({
                  LinkedIn: f.linkedin,
                  GitHub: f.github,
                  Portfolio: f.portfolio,
                }).map(
                  ([label, url]) =>
                    safeUrl(url) && (
                      <a className="textLink" key={label} href={safeUrl(url)}>
                        {label}
                      </a>
                    ),
                )}
                {f.email && (
                  <a className="textLink" href={"mailto:" + f.email}>
                    Email
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Contact() {
  return (
    <section className="wrap section split contactPanel">
      <div>
        <div className="eyebrow">Collaborations</div>
        <h2>Work with us</h2>
      </div>
      <div>
        <p>
          Tell us what you want to build. Outline your goals, budget and
          timeline, or write a quick message about a collaboration.
        </p>
        <Link className="action primary mt-6" to="/contact">
          Start a project <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
