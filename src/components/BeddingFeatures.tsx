import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import Icon from "@/components/Icon";

const roomAfter = "/images/econest-room-after.webp";

const fabricViews = [
  {
    label: "The bed",
    src: roomAfter,
    heading: "How the sheet falls",
    description: "Long-staple Egyptian cotton sateen drapes in soft folds. In morning light you can see its gentle sheen across the bed.",
  },
  {
    label: "The hem",
    src: "/images/econest-sateen-fold.webp",
    heading: "A closer look at the finish",
    description: "Look at the edge you fold back each night. The stitched hem gives the sheet a neat border, and the cotton falls softly just below it.",
  },
  {
    label: "The weave",
    src: "/images/econest-sateen-weave.webp",
    heading: "1000 thread count",
    description: "Our sheet sets and pillowcase sets use a 1000 thread count. Longer stretches of yarn sit at the surface of the sateen weave, giving it a smooth feel and a soft lustre.",
  },
];

export function RoomComparison() {
  const [before, setBefore] = useState(50);

  return (
    <section className="room-compare" aria-labelledby="room-compare-title">
      <div className="room-compare-intro">
        <h2 id="room-compare-title">What fresh sheets can do.</h2>
        <p id="room-compare-help">Swipe across the bed to see the same room dressed in Econest ivory sateen.</p>
      </div>
      <figure className="room-compare-figure">
        <div
          className="room-compare-stage"
          style={{ "--before": before + "%" } as CSSProperties}
        >
          <img src={roomAfter} alt="" width={1500} height={1000} loading="lazy" draggable={false} />
          <img
            className="room-compare-before"
            src="/images/econest-room-before.webp"
            alt=""
            width={1500}
            height={1000}
            loading="lazy"
            draggable={false}
          />
          <span className="room-compare-label" hidden={before < 25}>Before</span>
          <span className="room-compare-label room-compare-label-after" hidden={before > 75}>With Econest</span>
          <div className="room-compare-divider" aria-hidden="true" />
          <div className="room-compare-handle" aria-hidden="true">
            <Icon name="arrow" size={16} style={{ transform: "rotate(180deg)" }} />
            <Icon name="arrow" size={16} />
          </div>
          <input
            className="room-compare-slider"
            type="range"
            min={0}
            max={100}
            value={before}
            onChange={(event) => setBefore(event.currentTarget.valueAsNumber)}
            aria-label="Bedroom makeover comparison"
            aria-describedby="room-compare-help"
            aria-valuetext={before + "% before with slate bedding, " + (100 - before) + "% after with Econest ivory sateen"}
          />
        </div>
        <figcaption>Illustrated room styling</figcaption>
      </figure>
    </section>
  );
}

export function FabricZoom() {
  const [zoom, setZoom] = useState(0);
  const view = fabricViews[zoom];

  return (
    <section className="fabric-zoom" aria-labelledby="fabric-zoom-title">
      <div className="fabric-zoom-inner">
        <figure className="fabric-zoom-figure">
          <div className="fabric-zoom-stage">
            {fabricViews.map((frame, index) => (
              <img
                key={frame.src}
                className={index === zoom ? "is-active" : undefined}
                src={frame.src}
                alt=""
                width={1500}
                height={1000}
                loading="lazy"
              />
            ))}
          </div>
          <figcaption>Illustrated fabric details</figcaption>
        </figure>
        <div className="fabric-zoom-copy">
          <div className="eyebrow"><i /> Our cotton</div>
          <h2 id="fabric-zoom-title">From bed to thread.</h2>
          <p id="fabric-zoom-help">Move the slider for a closer look at our cotton sateen.</p>
          <div className="fabric-zoom-control">
            <input
              type="range"
              min={0}
              max={fabricViews.length - 1}
              step={1}
              value={zoom}
              onChange={(event) => setZoom(event.currentTarget.valueAsNumber)}
              aria-label="Fabric zoom"
              aria-describedby="fabric-zoom-help"
              aria-valuetext={view.label}
            />
            <div className="fabric-zoom-labels" aria-hidden="true">
              {fabricViews.map((frame, index) => (
                <span key={frame.label} className={index === zoom ? "is-active" : undefined}>
                  {frame.label}
                </span>
              ))}
            </div>
          </div>
          <div className="fabric-zoom-detail" aria-live="polite" aria-atomic="true">
            <h3>{view.heading}</h3>
            <p>{view.description}</p>
          </div>
          <Link className="text-link" to="/craftsmanship">
            Explore our cotton <Icon name="arrow" size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
