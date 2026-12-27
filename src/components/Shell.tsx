import { useDepth } from "./Depth";
import mark from "../mark.svg";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, Sun, Moon, X } from "lucide-react";
import { nav, more, descriptions } from "../data/site";
import { products } from "../data/products";

export function Brand() {
  return (
    <Link to="/" className="brand flex items-center gap-2.5">
      <img className="darkMark" src={mark} width="38" height="39" alt="" />
      <img
        className="lightMark"
        src="/brand/mark-light.svg"
        width="38"
        height="39"
        alt=""
      />
      Binary Builds
    </Link>
  );
}
function Theme() {
  const [dark, set] = useState(
    document.documentElement.dataset.theme !== "light",
  );
  useEffect(() => {
    const query = matchMedia("(prefers-color-scheme: dark)");
    function sync() {
      try {
        if (localStorage.getItem("bb-theme")) return;
      } catch {}
      document.documentElement.dataset.theme = query.matches ? "dark" : "light";
      set(query.matches);
    }
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  function change() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    set(!dark);
    try {
      localStorage.setItem("bb-theme", theme);
    } catch {}
  }
  return (
    <button
      className="icon"
      onClick={change}
      aria-label={"Switch to " + (dark ? "light" : "dark") + " theme"}
    >
      {dark ? <Sun /> : <Moon />}
    </button>
  );
}
export function Header() {
  const ref = useRef<HTMLDialogElement>(null);
  const { key } = useLocation();
  useEffect(() => {
    ref.current?.close();
  }, [key]);
  useEffect(() => {
    const wide = matchMedia("(min-width: 900px)");
    function close() {
      if (wide.matches) ref.current?.close();
    }
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);
  const links = nav.map(([path, label]) => (
    <NavLink
      key={path}
      to={path}
      className={path === "/contact" ? "contactLink" : ""}
    >
      {label}
      {path === "/contact" && <ArrowUpRight size={17} />}
    </NavLink>
  ));
  return (
    <header>
      <div className="scrollProgress" aria-hidden="true" />
      <div className="wrap bar flex items-center justify-between">
        <Brand />
        <nav className="desktop flex items-center" aria-label="Main">
          {links.slice(0, -1)}
        </nav>
        <div className="flex items-center gap-4">
          <Theme />
          <div className="desktop">{links.at(-1)}</div>
          <button
            className="icon mobile"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => ref.current?.showModal()}
          >
            <Menu />
          </button>
        </div>
      </div>
      <dialog
        ref={ref}
        aria-label="Navigation menu"
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div>
          <button
            className="icon ml-auto"
            aria-label="Close menu"
            onClick={() => ref.current?.close()}
          >
            <X />
          </button>
          <nav aria-label="Mobile" onClick={() => ref.current?.close()}>
            {links}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Brand />
            <p className="mt-4">Think. Build. Evolve</p>
          </div>
          {[
            nav.slice(0, 3).concat([more[0]]),
            nav.slice(3).concat([more[1]]),
            more.slice(2),
          ].map((group, i) => (
            <div key={i}>
              <strong>{["Portfolio", "Company", "Legal"][i]}</strong>
              {group.map(([path, label]) => (
                <Link to={path} key={path}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <small>© {new Date().getFullYear()} Binary Builds</small>
      </div>
    </footer>
  );
}
export function PageEffects() {
  useDepth();
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/$/, "") || "/";
    const product = products.find((p) => path === "/products/" + p.slug);
    const name =
      product?.name ?? [...nav, ...more].find(([url]) => url === path)?.[1];
    const title =
      path === "/"
        ? "Binary Builds | Independent Technology Studio"
        : (name ?? "Page not found") + " | Binary Builds";
    const description =
      product?.description ??
      descriptions[path] ??
      "This page could not be found.";
    document.title = title;
    for (const [selector, value] of [
      ['name="description"', description],
      ['property="og:title"', title],
      ['property="og:description"', description],
    ])
      document
        .querySelector("meta[" + selector + "]")
        ?.setAttribute("content", value);
    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    const studio = {
      "@type": "Organization",
      name: "Binary Builds",
      slogan: "Think. Build. Evolve",
    };
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      ...(product
        ? {
            "@type": "SoftwareApplication",
            name: product.name,
            description,
            applicationCategory: product.category,
            creator: studio,
          }
        : studio),
    });
    document.head.append(schema);
    const id = hash.slice(1);
    const target = id ? document.getElementById(id) : null;
    let hashObserver: MutationObserver | undefined;
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    } else if (id) {
      const main = document.querySelector("main");
      if (main) {
        hashObserver = new MutationObserver(() => {
          const late = document.getElementById(id);
          if (late) {
            hashObserver?.disconnect();
            late.focus({ preventScroll: true });
            late.scrollIntoView();
          }
        });
        hashObserver.observe(main, { childList: true, subtree: true });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
      document.querySelector("main")?.focus({ preventScroll: true });
    }
    return () => {
      hashObserver?.disconnect();
      schema.remove();
    };
  }, [pathname, key, hash]);
  return null;
}
