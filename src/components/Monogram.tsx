import { useEffect, useRef, useState } from "react";
import { Rotate3D } from "lucide-react";

export function Monogram({
  paint,
}: {
  paint: React.RefObject<(value: number) => void>;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const spin = useRef(() => {});
  useEffect(() => {
    const element = canvas.current!;
    let disposed = false;
    let progress = 0;
    let renderScene = () => {};
    paint.current = (value) => {
      progress = value;
      renderScene();
    };
    let clean: () => void = () => {};
    async function start() {
      const motion = matchMedia("(prefers-reduced-motion: reduce)");
      if (motion.matches) {
        const resume = () => {
          motion.removeEventListener("change", resume);
          start().catch(() => setReady(false));
        };
        motion.addEventListener("change", resume);
        clean = () => motion.removeEventListener("change", resume);
        return;
      }
      const { createModel } = await import("./model");
      if (disposed) return;
      const win = window as Window & {
        scheduler?: { yield?: () => Promise<void> };
      };
      if (win.scheduler?.yield) await win.scheduler.yield();
      else await new Promise((r) => requestAnimationFrame(r));
      if (disposed) return;
      const gl = element.getContext("webgl2", {
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
      if (!gl) return;
      const model = createModel(gl);
      const root = document.documentElement;
      let pointer: number | null = null,
        prev = 0,
        turn = 0,
        yaw = 0,
        tilt = 0,
        x = 0,
        y = 0,
        frame = 0,
        visible = true,
        inView = true;
      const startTime = performance.now();
      function schedule() {
        if (!frame && visible && inView && !document.hidden)
          frame = requestAnimationFrame(render);
      }
      function render(time: number) {
        frame = 0;
        const still = motion.matches;
        const intro = still
          ? 0
          : Math.pow(1 - Math.min(1, (time - startTime) / 720), 4);
        const ease = still ? 1 : 0.13;

        yaw += ((still ? 0 : turn) - yaw) * ease;
        x += ((still ? 0 : tilt) - x) * ease;
        y += ((still ? 0 : lean) - y) * ease;
        const weight = 1 - progress;
        model.draw(
          (0.16 + x) * weight,
          (-0.46 + y + yaw - intro * 0.2) * weight - (progress * Math.PI) / 2,
          progress,
          root.dataset.theme === "light",
        );
        if (
          !still &&
          weight > 0 &&
          (intro > 0 ||
            Math.abs(turn - yaw) + Math.abs(x - tilt) + Math.abs(y - lean) >
              0.001)
        )
          schedule();
      }
      renderScene = () => {
        visible = progress < 1;
        if (visible) schedule();
      };
      function resize() {
        element.width = element.height = Math.max(
          1,
          Math.min(
            1440,
            Math.round(element.clientWidth * Math.min(2, devicePixelRatio)),
          ),
        );
        renderScene();
      }
      let lean = 0;
      function down(e: PointerEvent) {
        if (motion.matches) return;
        element.setPointerCapture(e.pointerId);
        pointer = e.pointerId;
        prev = e.clientX;
      }
      function move(e: PointerEvent) {
        if (motion.matches) return;
        const rect = element.getBoundingClientRect();
        if (e.pointerId === pointer) {
          turn += ((e.clientX - prev) * 5) / rect.width;
          prev = e.clientX;
        } else if (e.pointerType === "mouse")
          lean = ((e.clientX - rect.left) / rect.width - 0.5) * 0.17;
        tilt = ((e.clientY - rect.top) / rect.height - 0.5) * 0.17;
        schedule();
      }
      function reset() {
        pointer = null;
        tilt = lean = 0;
        turn = Math.round(turn / (Math.PI * 2)) * Math.PI * 2;
        schedule();
      }
      spin.current = () => {
        turn += Math.PI * 2;
        schedule();
      };
      const theme = new MutationObserver(schedule);
      theme.observe(root, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
      const size = new ResizeObserver(resize);
      size.observe(element);
      const visibility = new IntersectionObserver((entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) schedule();
        else if (frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      });
      visibility.observe(element);
      function onVisChange() {
        if (!document.hidden) schedule();
        else if (frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      }
      document.addEventListener("visibilitychange", onVisChange);
      element.onpointerdown = down;
      element.onpointermove = move;
      element.onlostpointercapture = reset;
      element.onpointerleave = reset;

      motion.addEventListener("change", reset);
      const lost = () => setReady(false);
      element.addEventListener("webglcontextlost", lost);
      clean = () => {
        cancelAnimationFrame(frame);
        size.disconnect();
        theme.disconnect();
        visibility.disconnect();
        document.removeEventListener("visibilitychange", onVisChange);

        motion.removeEventListener("change", reset);
        model.dispose();
        element.onpointerdown =
          element.onpointermove =
          element.onlostpointercapture =
          element.onpointerleave =
            null;
        element.removeEventListener("webglcontextlost", lost);
      };
      resize();
      setReady(true);
    }
    start().catch(() => {
      if (!disposed) setReady(false);
    });
    return () => {
      paint.current = () => {};
      disposed = true;
      clean();
    };
  }, [paint]);
  return (
    <div className={"monogram" + (ready ? " loaded" : "")}>
      <div className="modelFallback" aria-hidden="true" />
      <canvas ref={canvas} aria-hidden="true" />
      {ready && (
        <button
          type="button"
          className="rotate"
          aria-label="Rotate the 3D logo"
          onClick={() => spin.current()}
        >
          <Rotate3D size={16} /> Rotate
        </button>
      )}
    </div>
  );
}
