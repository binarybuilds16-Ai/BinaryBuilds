import { Depth } from "../components/Depth";
import { Draft } from "../components/Brief";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Portfolio, Launch, Artwork, Badge } from "../components/Portfolio";
import {
  Domains,
  Philosophy,
  Roadmap,
  Story,
  Founders,
  Contact,
} from "../components/Studio";
import { products } from "../data/products";
function Intro({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="wrap intro">
      <div className="eyebrow">Binary Builds</div>
      <h1>{title}</h1>
      {children}
    </div>
  );
}
function Missing() {
  return (
    <Intro title="404 — Page not found">
      <p>We couldn’t find that page.</p>
      <Link className="textLink" to="/">
        <ArrowLeft /> Back to home
      </Link>
    </Intro>
  );
}
function Detail() {
  const { slug } = useParams();
  const p = products.find((p) => p.slug === slug);
  if (!p) return <Missing />;
  return (
    <>
      <div className={"wrap detail " + p.slug}>
        <div>
          <Link className="textLink mb-10" to="/products">
            <ArrowLeft /> All products
          </Link>
          <Badge product={p} />
          <h1>{p.name}</h1>
          <div className="category">
            {p.category}
            {p.status && " · " + p.status}
          </div>
          <p>{p.description}</p>
          <Launch product={p} />
        </div>
        <Depth key={p.slug} label={p.name}>
          <Artwork product={p} />
        </Depth>
      </div>
      <section className="wrap section">
        <h2>Key features</h2>
        <ul className="mt-7">
          {p.features.map((f) => (
            <li key={f} className="row">
              {f}
            </li>
          ))}
        </ul>
      </section>
      <Contact />
    </>
  );
}
export default function Pages({ page }: { page: string }) {
  switch (page) {
    case "products":
      return (
        <>
          <Intro title="Our products" />
          <Portfolio full />
        </>
      );
    case "detail":
      return <Detail />;
    case "projects":
      return (
        <>
          <Intro title="Projects & experiments">
            <p>
              Early prototypes and experimental projects will appear here as
              they’re shared. Explore the main portfolio in the meantime.
            </p>
            <Link className="textLink" to="/products">
              Explore Our Products →
            </Link>
          </Intro>
          <Roadmap />
        </>
      );
    case "team":
      return (
        <>
          <Intro title="Our team" />
          <Founders />
          <Contact />
        </>
      );
    case "about":
      return (
        <>
          <Intro title="The studio" />
          <Story />
          <Domains />
          <Philosophy />
          <Founders />
          <Contact />
        </>
      );
    case "roadmap":
      return (
        <>
          <Intro title="Innovation roadmap" />
          <Roadmap />
        </>
      );
    case "updates":
      return (
        <Intro title="Company updates">
          <p>There are no announcements to share yet.</p>
          <Link className="textLink" to="/roadmap">
            Explore the roadmap →
          </Link>
        </Intro>
      );
    case "contact":
      return <Draft />;
    case "privacy":
    case "terms":
      return (
        <Intro title={page === "privacy" ? "Privacy policy" : "Terms of use"}>
          <p>Draft template · Pending legal review</p>
          {page === "privacy" && (
            <p>
              Project drafts stay in this page until you leave. Copying puts the
              text on your clipboard. Opening WhatsApp includes the draft in a
              link, which may appear in browser history and is shared with
              WhatsApp. You choose whether to send it. Avoid including sensitive
              information.
            </p>
          )}
          {(page === "privacy"
            ? [
                "Information collected and local storage",
                "Purposes, retention and sharing",
                "Privacy rights and contact details",
              ]
            : [
                "Use of the website",
                "Intellectual property and third-party products",
                "Liability and governing law",
              ]
          ).map((title) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>Content pending approval.</p>
            </section>
          ))}
        </Intro>
      );
    default:
      return <Missing />;
  }
}
