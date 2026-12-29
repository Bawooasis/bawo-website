import { MapPin } from "lucide-react";
import { CONTENT } from "../constants/content";

type BoroughNetworkProps = {
  images: readonly string[];
};

/* Circle centers in percent of the stage. The SVG uses the same numbers,
   so every line ends exactly on a circle at any screen size. */
const NODES = [
  { x: 16.67, y: 24 },
  { x: 50, y: 24 },
  { x: 83.33, y: 24 },
  { x: 16.67, y: 70 },
  { x: 50, y: 70 },
  { x: 83.33, y: 70 },
] as const;

const LINKS: ReadonlyArray<[number, number]> = [
  [0, 1],
  [1, 2],
  [3, 4],
  [4, 5],
  [0, 3],
  [1, 4],
  [2, 5],
  [0, 4],
  [2, 4],
];

export default function BoroughNetwork({ images }: BoroughNetworkProps) {
  const { title, subtitle, cities } = CONTENT.globalReach;

  return (
    <section
      id="building-the-network"
      className="v3-section relative bawo-scroll-anchor"
      aria-labelledby="network-heading"
    >
      <div className="v3-wrap">
        <div className="v3-head">
          <p className="v3-eyebrow">
            <MapPin className="h-4 w-4" aria-hidden />
            First stop
          </p>
          <h2 id="network-heading" className="v3-h2">
            {title}
          </h2>
          <p className="v3-lead">{subtitle}</p>
        </div>

        <div className="v3-net">
          <svg className="v3-net__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="v3-net-gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
                <stop offset="0%" stopColor="#FFE5A0" />
                <stop offset="55%" stopColor="#F5B82E" />
                <stop offset="100%" stopColor="#B8750E" />
              </linearGradient>
            </defs>
            {LINKS.map(([a, b]) => (
              <line
                key={`${a}-${b}`}
                x1={NODES[a].x}
                y1={NODES[a].y}
                x2={NODES[b].x}
                y2={NODES[b].y}
                className="v3-net__line"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {cities.map((city, index) => (
            <div
              key={city.name}
              className="v3-net__node city-stat"
              style={{ left: `${NODES[index].x}%`, top: `${NODES[index].y}%` }}
            >
              <div className="v3-net__ring">
                <img
                  src={images[index]}
                  alt={`${city.name} on BawoSocial`}
                  loading={index < 3 ? "eager" : "lazy"}
                  decoding="async"
                />
              </div>
              <h3 className="v3-net__name">{city.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
