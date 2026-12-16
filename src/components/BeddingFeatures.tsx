import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import FabricViewer from "@/components/FabricViewer";
import Icon from "@/components/Icon";

export function RoomComparison() {
  const [before, setBefore] = useState(50);

  return (
    <section className="room-compare" aria-labelledby="room-compare-title">
      <div className="room-compare-intro">
        <h2 id="room-compare-title">Feel the difference.</h2>
        <p id="room-compare-help">
          Drag across the bed to see how smooth cotton sateen and a snug fit change how it looks and feels.
        </p>
      </div>
      <figure className="room-compare-figure">
        <div
          className="room-compare-stage"
          style={{ "--before": before + "%" } as CSSProperties}
        >
          <img src="/images/econest-family-after.webp" alt="" width={1500} height={1000} loading="lazy" draggable={false} />
          <img
            className="room-compare-before"
            src="/images/econest-family-before.webp"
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
            aria-label="Compare the fit and finish of the sheets"
            aria-describedby="room-compare-help room-compare-scenes"
            aria-valuetext={before + "% before, " + (100 - before) + "% with Econest"}
          />
        </div>
        <figcaption>
          <div className="room-compare-options" id="room-compare-scenes">
            <div>
              <button type="button" aria-pressed={before === 100} onClick={() => setBefore(100)}>Show before</button>
              <p>A coarse sheet bunches beneath the family and pulls away from the mattress corner.</p>
            </div>
            <div>
              <button type="button" aria-pressed={before === 0} onClick={() => setBefore(0)}>Show with Econest</button>
              <p>The family settles onto smooth Egyptian cotton sateen. Deep pockets and all-around elastic help the fitted sheet stay snug.</p>
            </div>
          </div>
          <small>Illustrated family scene</small>
        </figcaption>
      </figure>
    </section>
  );
}

export function FabricZoom() {
  return (
    <section className="fabric-zoom" aria-labelledby="fabric-zoom-title">
      <div className="fabric-zoom-inner">
        <FabricViewer />
        <div className="fabric-zoom-copy">
          <div className="eyebrow"><i /> Our cotton</div>
          <h2 id="fabric-zoom-title">From bed to thread.</h2>
          <p>Zoom through the soft folds of the sheet and into the weave, until you can see the fine yarns that give cotton sateen its smooth surface.</p>
          <div className="fabric-zoom-detail">
            <h3>1000 thread count cotton sateen</h3>
            <p>
              Our sheet sets and pillowcase sets use 100% long-staple Egyptian cotton.
              The sateen weave leaves longer stretches of yarn at the surface, giving the
              fabric its smooth feel and soft lustre.
            </p>
          </div>
          <Link className="text-link" to="/craftsmanship">
            Explore our cotton <Icon name="arrow" size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
