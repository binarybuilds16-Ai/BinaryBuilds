import { Depth } from "./Depth";
import { Terrain } from "./Terrain";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  FileText,
  Layers,
  Mountain,
  Plus,
  LayoutGrid,
  Rows2,
  Box,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { products, safeUrl, type Product } from "../data/products";
export function Picture({
  src,
  alt = "",
  fallback,
  eager = false,
}: {
  src?: string;
  alt?: string;
  fallback: React.ReactNode;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
  }, [src]);
  return src && !failed ? (
    <img
      key={src}
      loading={eager ? "eager" : "lazy"}
      alt={alt}
      src={src}
      onError={() => setFailed(true)}
    />
  ) : (
    fallback
  );
}
const icons: Record<string, typeof Calculator> = {
  flowcalc: Calculator,
  "resumecraft-ai": FileText,
  regintel: Layers,
  "raw-torque": Mountain,
};
export function Badge({ product: p }: { product: Product }) {
  const Icon = icons[p.slug] ?? Layers;
  return (
    <span className="badge">
      <Picture src={p.logo} fallback={<Icon size={25} />} />
    </span>
  );
}
export function Artwork({ product: p }: { product: Product }) {
  return (
    <div className={"art " + p.slug}>
      <Picture
        src={p.image}
        alt={p.alt}
        fallback={
          <div aria-hidden="true" className="concept">
            {p.slug === "flowcalc" ? (
              <div className="phone">
                <span className="deviceBack" />
                <span className="notch" />
                <small>1,248 × 12</small>
                <b>14,976</b>
                <div>
                  {"AC ± % ÷ 7 8 9 × 4 5 6 − 1 2 3 +".split(" ").map((v) => (
                    <i key={v}>{v}</i>
                  ))}
                </div>
              </div>
            ) : p.slug === "resumecraft-ai" ? (
              <div className="paper">
                <span className="sheet" />
                <span className="sheet" />
                <span className="seal">
                  <Badge product={p} />
                </span>
                <div className="flex gap-3 items-center">
                  <div className="portrait" />
                  <div>
                    <b>Alex Morgan</b>
                    <br />
                    Product Designer
                  </div>
                </div>
                {["Profile", "Experience", "Education"].map((t) => (
                  <div key={t}>
                    <strong>{t}</strong>
                    <hr />
                    <hr />
                    <hr />
                  </div>
                ))}
              </div>
            ) : p.slug === "regintel" ? (
              <div className="orbit">
                <span />
                <span />
                <span />
                <Badge product={p} />
              </div>
            ) : (
              <div className="range">
                <i />
                <Terrain />
              </div>
            )}
          </div>
        }
      />
    </div>
  );
}
export function Launch({ product }: { product: Product }) {
  const url = safeUrl(product.url);
  return url ? (
    <a className="action primary" href={url}>
      Launch Product <ArrowUpRight />
    </a>
  ) : null;
}
export function Portfolio({ full = false }: { full?: boolean }) {
  const [mode, setMode] = useState(0);
  const [index, setIndex] = useState(0);
  const list = mode === 1;
  const selected = products[index];
  function change(step: number) {
    setIndex((index + step + products.length) % products.length);
  }
  const switcher = (
    <div className="switcher" role="group" aria-label="Portfolio layout">
      {[LayoutGrid, Rows2, Box].map((Icon, i) => (
        <button
          key={i}
          aria-label={["Grid view", "List view", "3D view"][i]}
          aria-pressed={mode === i}
          onClick={() => setMode(i)}
        >
          <Icon size={17} />
          {i === 2 && <span>3D</span>}
        </button>
      ))}
    </div>
  );
  return (
    <section className="wrap section" id="portfolio" tabIndex={-1}>
      {!full && (
        <div className="sectionHead">
          <h2>Selected products</h2>
          <div className="views">
            {switcher}
            <Link className="textLink" to="/products">
              View all products <ArrowRight />
            </Link>
          </div>
        </div>
      )}
      {full && <div className="views mb-6 justify-end">{switcher}</div>}
      {mode === 2 ? (
        <div className="gallery">
          <div className="galleryTabs">
            {products.map((p, i) => (
              <button
                key={p.slug}
                aria-pressed={index === i}
                onClick={() => setIndex(i)}
              >
                <Badge product={p} />
                {p.name}
              </button>
            ))}
          </div>
          <article className={"viewer " + selected.slug}>
            <Depth key={selected.slug} label={selected.name}>
              <Artwork product={selected} />
            </Depth>
            <div className="viewerInfo" aria-live="polite">
              <div className="eyebrow">
                0{index + 1} / 0{products.length}
              </div>
              <h3>{selected.name}</h3>
              <p>{selected.description}</p>
              <Link className="textLink" to={"/products/" + selected.slug}>
                Learn more <ArrowUpRight />
              </Link>
              <div className="flex gap-3 mt-8">
                <button
                  className="icon"
                  aria-label="Previous product"
                  onClick={() => change(-1)}
                >
                  <ChevronLeft />
                </button>
                <button
                  className="icon"
                  aria-label="Next product"
                  onClick={() => change(1)}
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
          </article>
        </div>
      ) : (
        <div
          className={
            list ? "products compact" : full ? "products" : "products showcase"
          }
        >
          {products.map((p) => (
            <article
              onPointerMove={(e) => {
                if (
                  list ||
                  e.pointerType !== "mouse" ||
                  matchMedia("(prefers-reduced-motion: reduce)").matches
                )
                  return;
                const el = e.currentTarget,
                  box = el.getBoundingClientRect();
                const x = (e.clientX - box.left) / box.width,
                  y = (e.clientY - box.top) / box.height;
                el.style.setProperty("--rx", (0.5 - y) * 7 + "deg");
                el.style.setProperty("--ry", (x - 0.5) * 8 + "deg");
                el.style.setProperty("--spot", x * 100 + "% " + y * 100 + "%");
              }}
              key={p.slug}
              className={"card " + p.slug}
            >
              <div className="copy">
                <Badge product={p} />
                {full ? <h2>{p.name}</h2> : <h3>{p.name}</h3>}
                <div className="category">
                  {p.category}
                  {p.status && " · " + p.status}
                </div>
                <p>{p.description}</p>
                {full && (
                  <ul>
                    {p.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                )}
                <div className="flex flex-wrap gap-4">
                  <Link
                    className="learn"
                    aria-label={"Learn more about " + p.name}
                    to={"/products/" + p.slug}
                  >
                    Learn More <ArrowUpRight />
                  </Link>
                  <Launch product={p} />
                </div>
              </div>
              <Artwork product={p} />
            </article>
          ))}
        </div>
      )}
      <Link to="/projects" className="future flex items-center gap-4">
        <Plus />
        <span>Future products &amp; experiments</span>
        <ArrowRight className="ml-auto" />
      </Link>
    </section>
  );
}
