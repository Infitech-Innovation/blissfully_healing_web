"use client";

import Waterfall from "@/features/public/temples/purification/Waterfall";
// import PurificationExperience from "@/features/public/temples/purification/PurificationExperience";
import { PurificationPassageSection } from "@/features/public/temples/purification/FinalPassageSection";

const scatteredDrops = [
  { x: 8, y: 31, delay: -0.3 },
  { x: 20, y: 46, delay: -2.1 },
  { x: 33, y: 24, delay: -3.4 },
  { x: 42, y: 65, delay: -1.2 },
  { x: 60, y: 28, delay: -2.8 },
  { x: 72, y: 47, delay: -0.7 },
  { x: 88, y: 30, delay: -3.9 },
  { x: 94, y: 67, delay: -1.7 },
  { x: 10, y: 81, delay: -4.2 },
  { x: 36, y: 84, delay: -2.5 },
  { x: 63, y: 82, delay: -0.9 },
  { x: 87, y: 86, delay: -3.1 },
];

export default function PurificationPage() {
  const releases = [
    "Fear",
    "Grief",
    "Expectation",
    "Control",
    "Old stories",
    "What was never yours",
  ];
  return (
    <div className="purity-purification">
      {/* <PurificationExperience /> */}
      <div className="purity-waterfall-stage">
      <Waterfall />
      <section className="purity-arrival purity-waterfallArrival">
        <div className="purity-silkLight" />
        <div className="purity-heroFalls">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="purity-arrivalCopy">
          <p>TEMPLE III · PURIFICATION</p>
          <h1>
            Release what
            <br />
            no longer needs
            <br />
            <em>to be carried.</em>
          </h1>
          <h4>
            A sacred space for fluid release, renewal
            <br />
            and the ritual language of water.
          </h4>
        </div>
        <div className="purity-wordReflection">PURIFICATION</div>
        <div className="purity-stillWater" />
        <div className="purity-splashMist" />
        <div className="purity-scrollCue">
          FOLLOW THE WATER <b>↓</b>
        </div>
      </section>

      <section className="purity-pourScene purity-waterfallChapter">
        <div className="purity-waterColumn" />
        <div className="purity-impact">
          <i />
          <i />
          <i />
        </div>
        <div className="purity-pourCopy">
          <small>THE ACT OF RELEASE</small>
          <h1>
            Let it move
            <br />
            <em>through you.</em>
          </h1>
        </div>
      </section>

      </div>

      <section className="purity-releaseWords">
        <header>
          <small>A QUIET QUESTION</small>
          <h1>
            What are you
            <br />
            <em>ready to release?</em>
          </h1>
        </header>
        <div className="purity-sinkingWords">
          {releases.map((x, i) => (
            <span style={{ "--i": i } as React.CSSProperties} key={x}>
              {x}
            </span>
          ))}
        </div>
      </section>

      <section className="purity-breath">
        {[0, 1, 2].map((drop) => (
          <div
            key={`drop-${drop}`}
            className="purity-singleDrop"
            style={{ animationDelay: `${drop * 1.6}s` }}
            aria-hidden="true"
          />
        ))}
        {[0, 1, 2].flatMap((drop) =>
          [0, 1, 2].map((ring) => (
            <div
              key={`ripple-${drop}-${ring}`}
              className="purity-breathRipple"
              style={{ animationDelay: `${drop * 1.6 + ring * 0.22}s` }}
              aria-hidden="true"
            />
          )),
        )}
        {(["left", "right"] as const).map((side, index) => (
          <div
            key={`drop-${side}`}
            className={`purity-singleDrop purity-drop-${side}`}
            style={{ animationDelay: `${0.8 + index * 1.6}s` }}
            aria-hidden="true"
          />
        ))}
        {(["left", "right"] as const).flatMap((side, index) =>
          [0, 1, 2].map((ring) => (
            <div
              key={`ripple-${side}-${ring}`}
              className={`purity-breathRipple purity-drop-${side}`}
              style={{ animationDelay: `${0.8 + index * 1.6 + ring * 0.22}s` }}
              aria-hidden="true"
            />
          )),
        )}
        {scatteredDrops.flatMap(({ x, y, delay }) => [
          <div
            key={`drop-${x}-${y}`}
            className="purity-singleDrop"
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay}s` }}
            aria-hidden="true"
          />,
          ...[0, 1, 2].map((ring) => (
            <div
              key={`ripple-${x}-${y}-${ring}`}
              className="purity-breathRipple"
              style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay + ring * 0.22}s` }}
              aria-hidden="true"
            />
          )),
        ])}
        <h1>
          You do not have to
          <br />
          <em>carry everything forward.</em>
        </h1>
      </section>

      <section className="purity-reflection">
        <div className="purity-moonReflection" />
        <div className="purity-realMoon" />
        <div className="purity-reflectionCopy">
          <small>WATER BECOMES MOONLIGHT</small>
          <h1>
            Release is not an ending.
            <br />
            It is a return to rhythm.
          </h1>
        </div>
      </section>

      <section className="purity-templeComing">
        <div className="purity-comingWater" />
        <div className="purity-comingMoon" />
        <p className="purity-comingEyebrow">TEMPLE OF PURIFICATION</p>
        <h1 style={{ color: "#000" }}>
          COMING
          <br />
          <em>SOON</em>
        </h1>
        <h4 className="purity-comingStatement" style={{ color: "#fff" }}>
          A sacred world of release, purification and return is being prepared.
        </h4>
      </section>

      <section className="purity-lunarChamber">
        <div className="purity-lunarWater" />
        <div className="purity-moonInstallation">
          <div className="purity-moonHalo" />
          <div className="purity-moonBody" />
          <div className="purity-phaseRing">
            <span>WAXING · FULL · WANING · DARK · RETURN · </span>
          </div>
        </div>
        <div className="purity-ritualCopy">
          <small>ONE OF THE EXPERIENCES WITHIN</small>
          <h1>
            Moon
            <br />
            <em>Rituals</em>
          </h1>
          <h4>
            Rituals created around release, renewal and the cyclical wisdom of
            returning.
          </h4>
        </div>
      </section>

      <section className="purity-ending">
        <h1>
          What leaves creates space
          <br />
          <em>for what is ready to arrive.</em>
        </h1>
        <h4 className="mt-16">BLISSFULLY HEALING</h4>
      </section>
      <PurificationPassageSection />
    </div>
  );
}
