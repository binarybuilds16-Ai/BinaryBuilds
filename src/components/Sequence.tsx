import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Smartphone,
  Sparkles,
  Layers,
  Gamepad2,
  Check,
  Code2,
  Cpu,
  LayoutGrid,
} from "lucide-react";
import { Monogram } from "./Monogram";

const clamp = (n: number) => Math.max(0, Math.min(1, n));
function ramp(n: number, a: number, b: number) {
  const t = clamp((n - a) / (b - a));
  return t * t * (3 - 2 * t);
}

const buildModes = [
  {
    id: "mobile",
    label: "Mobile Apps",
    accent: "#2563ff",
    icon: Smartphone,
    tag: "iOS & Android",
    title: "Responsive mobile experiences",
    summary:
      "Fast, one-handed interfaces with offline-ready state and native-feeling motion.",
    modules: [
      "Navigation Shell",
      "Local State",
      "Gesture Motion",
      "Sync Engine",
    ],
  },
  {
    id: "ai",
    label: "AI Platforms",
    accent: "#16a394",
    icon: Sparkles,
    tag: "Applied AI",
    title: "Practical language & workflow tools",
    summary:
      "Structured AI assistance integrated directly into focused editing and career tools.",
    modules: [
      "Prompt Pipeline",
      "Structured Output",
      "Context Memory",
      "Review UI",
    ],
  },
  {
    id: "software",
    label: "Industry Software",
    accent: "#3b82f6",
    icon: Layers,
    tag: "SaaS & Systems",
    title: "Dedicated domain platforms",
    summary:
      "Clear information architecture for specialized teams and complex regulatory records.",
    modules: ["Typed Schemas", "Search & Index", "Role Access", "Audit Trail"],
  },
  {
    id: "games",
    label: "3D & Games",
    accent: "#ea580c",
    icon: Gamepad2,
    tag: "Interactive 3D",
    title: "Real-time simulation & worlds",
    summary:
      "Physics-driven terrain, custom shaders, and responsive controls built for the screen.",
    modules: ["Terrain Mesh", "Shader Pass", "Physics Loop", "Input Rig"],
  },
] as const;

const beatPositions = [0, 0.38, 0.67, 0.92];

export function Sequence() {
  const shell = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const paint = useRef<(progress: number) => void>(() => {});
  const [beat, setBeat] = useState(0);
  const [logoActive, enableLogo] = useState(true);
  const [stageActive, enableStage] = useState(false);
  const [selectedBuild, setSelectedBuild] = useState(0);

  const activeMode = buildModes[selectedBuild];
  const ActiveIcon = activeMode.icon;

  function jumpTo(targetBeat: number) {
    const section = shell.current;
    const panel = stage.current;
    if (!section || !panel) return;
    const top =
      section.offsetTop - parseFloat(getComputedStyle(panel).top || "0");
    const travel = Math.max(1, section.offsetHeight - panel.offsetHeight);
    const ratio = beatPositions[targetBeat] ?? 0;
    window.scrollTo({
      top: top + travel * ratio,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  useEffect(() => {
    const section = shell.current!;
    const panel = stage.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      top = 0,
      travel = 1,
      old = -1;

    function sync() {
      frame = 0;
      const raw = clamp((window.scrollY - top) / travel);
      const value = motion.matches
        ? raw < 0.22
          ? 0
          : raw < 0.52
            ? 0.38
            : raw < 0.78
              ? 0.67
              : 0.92
        : raw;
      if (value === old) return;
      old = value;

      // Beat 0 -> Blue Edge -> Beat 1 (App Architecture)
      const logoTurn = ramp(value, 0.03, 0.26);
      const b0Out = ramp(value, 0.14, 0.25);
      const edge = ramp(value, 0.19, 0.25) * (1 - ramp(value, 0.28, 0.35));
      const stageShow = ramp(value, 0.25, 0.32);
      const stageTurn = ramp(value, 0.26, 0.44);

      // Beat 1: "We build apps."
      const b1In = ramp(value, 0.24, 0.33);
      const b1Out = ramp(value, 0.47, 0.56);
      const b1Wipe = ramp(value, 0.26, 0.42);
      const explode = ramp(value, 0.31, 0.47) * (1 - ramp(value, 0.52, 0.64));

      // Beat 2: "Built to ship." (side-flip: visual moves left, text right)
      const b2In = ramp(value, 0.52, 0.61);
      const b2Out = ramp(value, 0.74, 0.82);
      const b2Wipe = ramp(value, 0.55, 0.71);
      const flip = ramp(value, 0.51, 0.63) * (1 - ramp(value, 0.74, 0.85));

      // Beat 3: "Pick your build."
      const b3In = ramp(value, 0.79, 0.88);
      const b3Wipe = ramp(value, 0.81, 0.93);

      const s = panel.style;
      s.setProperty("--b0Out", String(b0Out));
      s.setProperty("--logo", String(1 - ramp(value, 0.23, 0.28)));
      s.setProperty("--hint", String(1 - ramp(value, 0.02, 0.12)));
      s.setProperty("--markScale", String(1 - 0.92 * logoTurn));
      s.setProperty("--edge", String(edge));

      s.setProperty("--device", String(stageShow));
      s.setProperty("--phoneAngle", 90 * (1 - stageTurn) + "deg");
      s.setProperty("--roll", -5 * Math.sin(Math.PI * stageTurn) + "deg");
      s.setProperty("--explode", String(explode));
      s.setProperty("--flip", String(flip));

      s.setProperty("--b1In", String(b1In));
      s.setProperty("--b1Out", String(b1Out));
      s.setProperty("--b1Wipe", String(b1Wipe));

      s.setProperty("--b2In", String(b2In));
      s.setProperty("--b2Out", String(b2Out));
      s.setProperty("--b2Wipe", String(b2Wipe));

      s.setProperty("--b3In", String(b3In));
      s.setProperty("--b3Wipe", String(b3Wipe));

      paint.current(logoTurn);

      const nextBeat =
        value < 0.24 ? 0 : value < 0.53 ? 1 : value < 0.8 ? 2 : 3;
      setBeat(nextBeat);
      enableLogo(value < 0.18);
      enableStage(value >= 0.34);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(sync);
    }
    function measure() {
      top =
        section.getBoundingClientRect().top +
        window.scrollY -
        parseFloat(getComputedStyle(panel).top || "0");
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
    <section
      className="sequence"
      ref={shell}
      style={{ "--buildAccent": activeMode.accent } as React.CSSProperties}
    >
      <div className="hero" ref={stage}>
        <div className="wrap heroInside">
          {/* Beat 0: Studio Intro */}
          <div className="beat beat0" inert={beat !== 0}>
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

          {/* Beat 1: App Architecture */}
          <div className="beat beat1" inert={beat !== 1}>
            <div className="eyebrow">01 · App architecture</div>
            <h2>
              We build{" "}
              <span className="wipeText" data-text="apps.">
                apps.
              </span>
            </h2>
            <p>
              From first sketch to shipping product—interfaces, local state, and
              modular systems designed to hold up in real use.
            </p>
            <div className="beatTags">
              <span>UI Systems</span>
              <span>State &amp; Sync</span>
              <span>Native Speed</span>
            </div>
          </div>

          {/* Beat 2: Engineering Craft (Right-aligned opposite left stage) */}
          <div className="beat beat2" inert={beat !== 2}>
            <div className="eyebrow">02 · Engineering craft</div>
            <h2>
              Built to{" "}
              <span className="wipeText wipe2" data-text="ship.">
                ship.
              </span>
            </h2>
            <p>
              Responsive layouts, accessible navigation, and purposeful motion
              engineered cleanly across desktop and mobile.
            </p>
            <div className="beatTags">
              <span>Strict TypeScript</span>
              <span>WCAG AA</span>
              <span>60fps Motion</span>
            </div>
          </div>

          {/* Beat 3: Interactive Build Selector */}
          <div className="beat beat3" inert={beat !== 3}>
            <div className="eyebrow">03 · Studio capabilities</div>
            <h2>
              Pick your{" "}
              <span className="wipeText wipe3" data-text="build.">
                build.
              </span>
            </h2>
            <p>{activeMode.summary}</p>
            <div
              className="buildPills"
              role="group"
              aria-label="Choose a build discipline"
            >
              {buildModes.map((mode, i) => {
                const Icon = mode.icon;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    aria-pressed={selectedBuild === i}
                    onClick={() => setSelectedBuild(i)}
                  >
                    <Icon size={15} />
                    {mode.label}
                  </button>
                );
              })}
            </div>
            <div className="actions flex flex-wrap gap-3">
              <Link className="action primary" to="/contact">
                Start a project <ArrowUpRight />
              </Link>
              <Link className="action" to="/#portfolio">
                View portfolio <ArrowDown />
              </Link>
            </div>
          </div>

          {/* Shared 3D Visual Stage */}
          <div className="scene">
            <div className="markFrame" inert={!logoActive}>
              <Monogram paint={paint} />
            </div>
            <div className="blueEdge" aria-hidden="true" />
            <div className="builderFrame" inert={!stageActive}>
              <div className="builderSlot">
                <div
                  className={"builderDevice " + (beat === 2 ? "shipMode" : "")}
                >
                  <div className="builderBack" aria-hidden="true" />
                  <div className="builderGlass">
                    <div className="builderTop">
                      <span className="builderDots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      <strong>
                        {beat === 1
                          ? "App Architecture"
                          : beat === 2
                            ? "Build Pipeline"
                            : activeMode.tag}
                      </strong>
                      <span className="builderBadge">
                        <ActiveIcon size={14} />
                      </span>
                    </div>

                    <div className="builderBody">
                      <div className="builderHeroCard">
                        <span className="builderEyebrow">
                          {beat === 1
                            ? "Blueprint · v1"
                            : beat === 2
                              ? "Production · Ready"
                              : activeMode.label}
                        </span>
                        <h3>{activeMode.title}</h3>
                      </div>

                      <div className="builderLayers">
                        {activeMode.modules.map((mod, idx) => (
                          <div
                            key={mod}
                            className="builderLayer"
                            style={
                              { "--layer": idx + 1 } as React.CSSProperties
                            }
                          >
                            <span className="layerIcon">
                              {idx === 0 ? (
                                <LayoutGrid size={13} />
                              ) : idx === 1 ? (
                                <Code2 size={13} />
                              ) : idx === 2 ? (
                                <Cpu size={13} />
                              ) : (
                                <Check size={13} />
                              )}
                            </span>
                            <span>{mod}</span>
                            <small>0{idx + 1}</small>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="builderFooter">
                      <span>Think · Build · Evolve</span>
                      <span className="builderProgress">
                        <i />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            className={"sceneStep " + (beat === 3 ? "backStep" : "")}
            onClick={() => jumpTo(beat === 3 ? 0 : beat + 1)}
          >
            {beat === 3 ? <ArrowUp /> : <ArrowDown />}
            {beat === 3
              ? "Back to studio"
              : beat === 0
                ? "Scroll to explore"
                : "Next stage"}
          </button>
        </div>
      </div>
    </section>
  );
}
