import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowDown, ArrowUpRight, ArrowUp } from "lucide-react";
import { FlowDemo } from "./FlowDemo";
import { Monogram } from "./Monogram";
import { products } from "../data/products";

const clamp = (n: number) => Math.max(0, Math.min(1, n));
function ramp(n: number, a: number, b: number) {
  const t = clamp((n - a) / (b - a));
  return t * t * (3 - 2 * t);
}
export function Sequence() {
  const shell = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const paint = useRef<(progress: number) => void>(() => {});
  const [product, setProduct] = useState(false);
  const [interactive, allow] = useState(false);
  const [logoActive, enableLogo] = useState(true);
  const flow = products.find((p) => p.slug === "flowcalc")!;
  function jump(end: boolean) {
    const section = shell.current!,
      panel = stage.current!;
    window.scrollTo({
      top:
        section.offsetTop -
        parseFloat(getComputedStyle(panel).top) +
        (end ? section.offsetHeight - panel.offsetHeight : 0),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  useEffect(() => {
    const section = shell.current!,
      panel = stage.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      top = 0,
      travel = 1,
      old = -1;
    function sync() {
      frame = 0;
      const raw = clamp((window.scrollY - top) / travel);
      const value = motion.matches ? Number(raw >= 0.5) : raw;
      if (value === old) return;
      old = value;
      const productTurn = ramp(value, 0.465, 0.84);
      const logoTurn = ramp(value, 0.04, 0.49);
      const show = ramp(value, 0.435, 0.495);
      const copyOut = ramp(value, 0.28, 0.4),
        copyIn = ramp(value, 0.38, 0.475);
      const style = panel.style;
      style.setProperty("--leave", String(copyOut));
      style.setProperty("--arrive", String(copyIn));
      style.setProperty("--logo", String(1 - ramp(value, 0.44, 0.49)));
      style.setProperty("--device", String(show));
      style.setProperty("--phoneAngle", 90 * (1 - productTurn) + "deg");
      style.setProperty("--roll", -6 * Math.sin(Math.PI * productTurn) + "deg");
      style.setProperty("--markScale", String(1 - 0.926 * logoTurn));
      style.setProperty(
        "--edge",
        String(ramp(value, 0.36, 0.46) * (1 - ramp(value, 0.51, 0.62))),
      );
      style.setProperty("--hint", String(1 - ramp(value, 0.03, 0.19)));
      paint.current(logoTurn);
      setProduct(value >= 0.39);
      allow(value >= 0.795);
      enableLogo(value < 0.26);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(sync);
    }
    function measure() {
      top =
        section.getBoundingClientRect().top +
        window.scrollY -
        parseFloat(getComputedStyle(panel).top);
      travel = Math.max(1, section.offsetHeight - panel.offsetHeight);
      old = -1;
      schedule();
    }
    const size = new ResizeObserver(measure);
    size.observe(section);
    size.observe(panel);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    motion.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
    };
  }, []);
  return (
    <section className="sequence" ref={shell}>
      <div className="hero" ref={stage}>
        <div className="wrap heroInside">
          <div className="captions">
            <div className="heroText" inert={product}>
              <div className="eyebrow">Independent technology studio</div>
              <h1>
                Think. Build. <span>Evolve</span>
              </h1>
              <p>
                At Binary Builds, we design and develop software, AI platforms,
                mobile apps and games.
              </p>
              <div className="actions flex flex-wrap gap-3">
                <Link className="action primary" to="/products">
                  Explore Our Products <ArrowRight />
                </Link>
                <Link className="action" to="/#story">
                  Discover Our Story <ArrowDown />
                </Link>
              </div>
            </div>
            <div className="flowCopy" inert={!product}>
              <div className="eyebrow">Product preview · 01</div>
              <h2>{flow.name}</h2>
              <p>
                Try a calculation, then open the history icon to bring an
                earlier result back to the keypad.
              </p>
              <div className="actions flex flex-wrap gap-3">
                <Link className="action primary" to={"/products/" + flow.slug}>
                  Explore FlowCalc <ArrowUpRight />
                </Link>
                <Link className="action" to="/#portfolio">
                  All products <ArrowDown />
                </Link>
              </div>
            </div>
          </div>
          <div className="scene">
            <div className="markFrame" inert={!logoActive}>
              <Monogram paint={paint} />
            </div>
            <div className="blueEdge" aria-hidden="true" />
            <div className="phoneFrame" inert={!interactive}>
              <FlowDemo />
            </div>
          </div>
          <button
            className={"sceneStep " + (product ? "backStep" : "")}
            onClick={() => jump(!product)}
          >
            {product ? <ArrowUp /> : <ArrowDown />}
            {product ? "Back to studio" : "Scroll to explore"}
          </button>
        </div>
      </div>
    </section>
  );
}
