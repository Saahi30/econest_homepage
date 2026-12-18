import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

const frames = [
  {
    src: "/images/econest-room-after.webp",
    label: "The bed",
    origin: "50% 60%",
    start: 0, opaque: 0, end: 0.38, magnification: 3.15,
  },
  {
    src: "/images/econest-zoom-fold.webp",
    fallback: "/images/econest-sateen-fold.webp",
    label: "The folds",
    origin: "50% 59%",
    start: 0.22, opaque: 0.38, end: 0.64, magnification: 3.05,
  },
  {
    src: "/images/econest-zoom-surface.webp",
    fallback: "/images/econest-sateen-weave.webp",
    label: "The woven surface",
    origin: "50% 53%",
    start: 0.48, opaque: 0.64, end: 0.9, magnification: 2.8,
  },
  {
    src: "/images/econest-zoom-threads.webp",
    fallback: "/images/econest-sateen-weave.webp",
    label: "The threads",
    origin: "50% 53%",
    start: 0.73, opaque: 0.9, end: 1, magnification: 1.35,
  },
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => value * value * (3 - 2 * value);
const zoomStep = 0.16;
type LoadState = "loading" | "ready" | "unavailable";
type Point = { x: number; y: number };

export default function FabricViewer() {
  const [zoom, setZoom] = useState(0);
  const [travelling, setTravelling] = useState(false);
  const [loaded, setLoaded] = useState<LoadState[]>(() => frames.map(() => "loading"));
  const surface = useRef<HTMLDivElement>(null);
  const position = useRef(0);
  const destination = useRef(0);
  const animation = useRef(0);
  const pointers = useRef(new Map<number, Point>());
  const ready = loaded.every((state) => state !== "loading");
  const hasCloseup = loaded.slice(1).includes("ready");
  const interactive = ready && hasCloseup;
  const label = frames.reduce((visible, frame, index) =>
    loaded[index] !== "unavailable" && zoom >= (frame.start + frame.opaque) / 2
      ? frame.label : visible,
    frames[0].label,
  );

  function markFrame(index: number, state: LoadState) {
    setLoaded((current) => current.map((value, item) => item === index ? state : value));
  }

  function setPosition(value: number) {
    position.current = value;
    setZoom(value);
  }

  function stopZoom() {
    cancelAnimationFrame(animation.current);
    destination.current = position.current;
    setTravelling(false);
  }

  function moveBy(amount: number) {
    stopZoom();
    destination.current = clamp(position.current + amount);
    setPosition(destination.current);
  }

  function animateTo(value: number, duration: number, playJourney = false) {
    cancelAnimationFrame(animation.current);
    const start = position.current;
    const target = clamp(value);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    destination.current = target;
    if (motion.matches || start === target) {
      setTravelling(false);
      setPosition(target);
      return;
    }
    const began = performance.now();
    setTravelling(playJourney);
    function tick(time: number) {
      const fraction = motion.matches ? 1 : clamp((time - began) / duration);
      setPosition(start + (target - start) * ease(fraction));
      if (fraction < 1) animation.current = requestAnimationFrame(tick);
      else setTravelling(false);
    }
    animation.current = requestAnimationFrame(tick);
  }

  function zoomBy(amount: number) {
    animateTo((travelling ? position.current : destination.current) + amount, 390);
  }

  useEffect(() => {
    const element = surface.current;
    if (!element || !interactive) return;

    function wheel(event: WheelEvent) {
      if (document.activeElement !== element) return;
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1;
      const amount = -event.deltaY * unit * 0.0012;
      if (clamp(position.current + amount) === position.current) return;
      event.preventDefault();
      cancelAnimationFrame(animation.current);
      destination.current = clamp(position.current + amount);
      setTravelling(false);
      setPosition(destination.current);
    }

    element.addEventListener("wheel", wheel, { passive: false });
    return () => {
      element.removeEventListener("wheel", wheel);
      cancelAnimationFrame(animation.current);
    };
  }, [interactive]);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!interactive || event.button !== 0) return;
    stopZoom();
    event.currentTarget.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const previous = pointers.current.get(event.pointerId);
    if (!previous) return;
    const point = { x: event.clientX, y: event.clientY };
    const other = [...pointers.current].find(([id]) => id !== event.pointerId)?.[1];
    if (other) {
      const previousDistance = Math.hypot(previous.x - other.x, previous.y - other.y);
      const distance = Math.hypot(point.x - other.x, point.y - other.y);
      if (distance > 0 && previousDistance > 0) {
        moveBy(Math.log(distance / previousDistance) * 0.7);
      }
    } else {
      moveBy((point.x - previous.x) / event.currentTarget.clientWidth);
    }
    pointers.current.set(event.pointerId, point);
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId);
  }

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case "ArrowUp":
      case "ArrowRight":
      case "+":
      case "=": zoomBy(0.08); break;
      case "ArrowDown":
      case "ArrowLeft":
      case "-": zoomBy(-0.08); break;
      case "PageUp": zoomBy(0.24); break;
      case "PageDown": zoomBy(-0.24); break;
      case "Home": animateTo(0, 640); break;
      case "End": animateTo(1, 640); break;
      default: return;
    }
    event.preventDefault();
  }

  function toggleJourney() {
    if (travelling) {
      stopZoom();
    } else if (zoom >= 1) {
      animateTo(0, 950);
    } else {
      animateTo(1, Math.max(700, (1 - zoom) * 3600), true);
    }
  }

  return (
    <figure className="fabric-zoom-figure">
      <div
        ref={surface}
        className="fabric-zoom-stage"
        role={interactive ? "slider" : "img"}
        tabIndex={interactive ? 0 : undefined}
        aria-label={interactive ? "Fabric magnification" : "A bed dressed in ivory cotton sateen"}
        aria-describedby={interactive ? "fabric-zoom-instructions" : undefined}
        aria-valuemin={interactive ? 0 : undefined}
        aria-valuemax={interactive ? 100 : undefined}
        aria-valuenow={interactive ? Math.round(zoom * 100) : undefined}
        aria-valuetext={interactive ? label : undefined}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onKeyDown={interactive ? handleKey : undefined}
      >
        {frames.map((frame, index) => {
          const advance = clamp((zoom - frame.start) / (frame.end - frame.start));
          const opacity = index === 0 ? 1 : ease(clamp((zoom - frame.start) / (frame.opaque - frame.start)));
          return (
            <img
              key={frame.src}
              src={frame.src}
              alt=""
              width={1500}
              height={1000}
              loading="lazy"
              draggable={false}
              style={{
                opacity: loaded[index] === "ready" ? opacity : 0,
                transform: `scale(${frame.magnification ** advance})`,
                transformOrigin: frame.origin,
              }}
              onLoad={() => markFrame(index, "ready")}
              onError={(event) => {
                const image = event.currentTarget;
                if (frame.fallback && !image.dataset.fallback) {
                  image.dataset.fallback = "true";
                  image.src = frame.fallback;
                } else {
                  markFrame(index, "unavailable");
                }
              }}
            />
          );
        })}
        <span className="fabric-zoom-scale" aria-hidden="true">{label}</span>
      </div>
      <div className="fabric-viewer-toolbar">
        <button
          type="button"
          className="solid"
          disabled={!interactive}
          onClick={toggleJourney}
        >
          {travelling ? "Pause zoom" : zoom >= 1 ? "Return to the bed" : "Zoom into the threads"}
        </button>
        <div className="fabric-viewer-controls" role="group" aria-label="Fabric zoom controls">
          <button type="button" aria-label="Zoom out" disabled={!interactive || zoom <= 0} onClick={() => zoomBy(-zoomStep)}>
            −
          </button>
          <button type="button" aria-label="Zoom in" disabled={!interactive || zoom >= 1} onClick={() => zoomBy(zoomStep)}>
            +
          </button>
        </div>
      </div>
      <figcaption id="fabric-zoom-instructions">
        {interactive ? "Drag right, pinch or use + and − to zoom. Illustrative close-ups."
          : ready ? "Fabric close-ups are unavailable."
          : "Loading fabric close-ups…"}
      </figcaption>
    </figure>
  );
}
