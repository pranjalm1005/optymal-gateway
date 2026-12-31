import "./NightSky.css";

// Fixed "random" numbers, so the stars stay put on every render
const rand = (n) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

const stars = Array.from({ length: 170 }, (_, i) => ({
  left: `${rand(i + 1) * 100}%`,
  top: `${rand(i + 501) * 100}%`,
  "--size": `${i % 8 === 0 ? 7 + rand(i + 9) * 6 : 1 + rand(i + 9) * 1.6}px`,
  opacity: 0.35 + rand(i + 33) * 0.6,
  animationDelay: `${-rand(i + 77) * 6}s`,
}));

export default function NightSky() {
  return (
    <div className="night-sky" aria-hidden="true">
      {stars.map((style, i) => (
        <i key={i} className={i % 8 === 0 ? "star spark" : "star"} style={style} />
      ))}
      <div className="moon" />
      <div className="fog fog-back" />
      <div className="fog fog-front" />
    </div>
  );
}
