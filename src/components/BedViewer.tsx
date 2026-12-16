import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type BedScene = ReturnType<typeof import("./bedScene").createBedScene>;
type Point = { x: number; y: number };

export default function BedViewer() {
  const [status, setStatus] = useState<"poster" | "loading" | "ready" | "fallback">("poster");
  const [opened, setOpened] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<BedScene | null>(null);
  const pointers = useRef(new Map<number, Point>());

  useEffect(() => {
    const element = canvas.current;
    if (!opened || !element) return;
    let cancelled = false;

    function zoomWithWheel(event: WheelEvent) {
      if (document.activeElement !== element || !scene.current) return;
      event.preventDefault();
      scene.current.zoom(-Math.sign(event.deltaY) * 0.06);
    }

    function showFallback(event: Event) {
      event.preventDefault();
      scene.current?.dispose();
      scene.current = null;
      setStatus("fallback");
    }

    void import("./bedScene").then(({ createBedScene }) => {
      if (cancelled) return;
      scene.current = createBedScene(element);
      setStatus("ready");
    }).catch(() => {
      if (!cancelled) setStatus("fallback");
    });

    element.addEventListener("wheel", zoomWithWheel, { passive: false });
    element.addEventListener("webglcontextlost", showFallback);
    return () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
      element.removeEventListener("wheel", zoomWithWheel);
      element.removeEventListener("webglcontextlost", showFallback);
    };
  }, [opened]);

  useEffect(() => {
    if (status === "ready") canvas.current?.focus({ preventScroll: true });
  }, [status]);

  function startDrag(event: PointerEvent<HTMLCanvasElement>) {
    event.currentTarget.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
  }

  function moveDrag(event: PointerEvent<HTMLCanvasElement>) {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) return;
    const point = { x: event.clientX, y: event.clientY };
    const other = [...pointers.current].find(([id]) => id !== event.pointerId)?.[1];
    if (other) {
      const previousDistance = Math.hypot(previous.x - other.x, previous.y - other.y);
      const distance = Math.hypot(point.x - other.x, point.y - other.y);
      if (distance > 0 && previousDistance > 0) {
        scene.current?.zoom(Math.log(distance / previousDistance) * 0.6, true);
      }
    } else {
      scene.current?.rotate((point.x - previous.x) * 0.009, (previous.y - point.y) * 0.007);
    }
    pointers.current.set(event.pointerId, point);
  }

  function endDrag(event: PointerEvent<HTMLCanvasElement>) {
    pointers.current.delete(event.pointerId);
  }

  function handleKey(event: KeyboardEvent<HTMLCanvasElement>) {
    switch (event.key) {
      case "ArrowLeft": scene.current?.rotate(-0.16, 0); break;
      case "ArrowRight": scene.current?.rotate(0.16, 0); break;
      case "ArrowUp": scene.current?.rotate(0, 0.12); break;
      case "ArrowDown": scene.current?.rotate(0, -0.12); break;
      case "+":
      case "=": scene.current?.zoom(0.17); break;
      case "-": scene.current?.zoom(-0.17); break;
      case "Home": scene.current?.reset(); break;
      default: return;
    }
    event.preventDefault();
  }

  return (
    <figure className="fabric-zoom-figure">
      <div className="fabric-zoom-stage" data-viewer-status={status}>
        {status !== "ready" && (
          <img
            src={status === "fallback" ? "/images/econest-sateen-fold.webp" : "/images/econest-room-after.webp"}
            alt={status === "fallback"
              ? "Close-up of a smooth ivory sateen sheet and its stitched hem"
              : "A bed dressed in smooth ivory cotton sateen"}
            width={1500}
            height={1000}
            loading="lazy"
          />
        )}
        <canvas
          ref={canvas}
          tabIndex={status === "ready" ? 0 : -1}
          hidden={status === "poster" || status === "fallback"}
          aria-hidden={status !== "ready"}
          aria-label="Interactive 3D bed with ivory sateen bedding"
          aria-describedby="bed-viewer-keys"
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onKeyDown={handleKey}
        />
        <span id="bed-viewer-keys" className="sr-only">
          Arrow keys rotate the bed. Plus and minus zoom. Home resets the view.
        </span>
        {status === "poster" && (
          <button
            type="button"
            className="solid bed-viewer-launch"
            onClick={() => {
              setStatus("loading");
              setOpened(true);
            }}
          >
            Explore the bed in 3D
          </button>
        )}
        {status === "loading" && <span className="bed-viewer-message" role="status">Loading 3D bed…</span>}
        {status === "ready" && (
          <div className="bed-viewer-controls" role="group" aria-label="3D bed controls">
            <button type="button" aria-label="Zoom out" onClick={() => scene.current?.zoom(-0.17)}>−</button>
            <button type="button" aria-label="Zoom in" onClick={() => scene.current?.zoom(0.17)}>+</button>
            <button type="button" onClick={() => scene.current?.reset()}>Reset view</button>
          </div>
        )}
      </div>
      <figcaption>
        {status === "ready" && "Drag to rotate. Pinch or use the buttons to zoom."}
        {status === "fallback" && "3D isn’t available on this device. Shown here is an illustration of the fabric."}
      </figcaption>
    </figure>
  );
}
