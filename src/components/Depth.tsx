import { useEffect, useRef, useState, type ReactNode } from "react";
import { Layers, RotateCcw } from "lucide-react";

// Keep continuous pointer and scroll changes outside React's render loop.
export function Depth({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const turn = useRef(0);
  const start = useRef(0);
  function move(value: number) {
    turn.current = Math.max(-48, Math.min(48, value));
    ref.current?.style.setProperty("--turn", turn.current + "deg");
  }
  return (
    <div className={"inspector" + (open ? " exploded" : "")} ref={ref}>
      <div
        className="dragZone"
        tabIndex={0}
        role="group"
        aria-label={
          label + " model. Drag or use left and right arrow keys to turn."
        }
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            move(turn.current + (e.key === "ArrowRight" ? 12 : -12));
          }
        }}
        onPointerDown={(e) => {
          start.current = e.clientX - turn.current * 3;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            move((e.clientX - start.current) / 3);
        }}
      >
        {children}
      </div>
      <div className="modelControls">
        <button aria-pressed={open} onClick={() => setOpen(!open)}>
          <Layers size={16} />
          {open ? "Assemble" : "Separate layers"}
        </button>
        <button
          aria-label="Reset product view"
          onClick={() => {
            move(0);
            setOpen(false);
          }}
        >
          <RotateCcw size={16} />
        </button>
      </div>
    </div>
  );
}
export function useDepth() {
  useEffect(() => {
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const active = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries)
        if (e.isIntersecting) active.add(e.target);
        else active.delete(e.target);
      schedule();
    });
    function register() {
      for (const el of active)
        if (!el.isConnected) {
          observer.unobserve(el);
          active.delete(el);
        }
      document
        .querySelectorAll(
          ".art,.process,.founder,.intro,.storyText,.contactPanel,.sectionHead,.focusGroup,.roadList,.detail>div:first-child",
        )
        .forEach((el) => observer.observe(el));
      schedule();
    }
    function draw() {
      frame = 0;
      const changes = Array.from(active, (el) => {
        const rect = el.getBoundingClientRect();
        return [
          el,
          Math.min(
            1,
            Math.max(
              -1,
              (rect.top + rect.height / 2 - innerHeight / 2) /
                ((innerHeight + rect.height) / 2),
            ),
          ),
        ] as const;
      });
      for (const [el, value] of changes)
        (el as HTMLElement).style.setProperty(
          "--depth",
          pref.matches ? "0" : value.toFixed(3),
        );
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const tree = new MutationObserver(register);
    tree.observe(document.querySelector("main")!, {
      childList: true,
      subtree: true,
    });
    register();
    function scroll() {
      if (!pref.matches) schedule();
    }
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", schedule);
    pref.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      tree.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", schedule);
      pref.removeEventListener("change", schedule);
    };
  }, []);
}
