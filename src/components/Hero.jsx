import { useEffect, useState } from "react";
import { FaCloud, FaMobileScreenButton, FaShieldHalved, FaRobot, FaChartColumn, FaGlobe, FaGears, FaCreditCard } from "react-icons/fa6";

const tiles = [
  [FaCloud, "Cloud", 30, 0, "#5b8cff"], [FaMobileScreenButton, "Mobile", 6, 24, "#38bdf8"],
  [FaShieldHalved, "Security", 66, 10, "#60a5fa"], [FaRobot, "AI", 40, 38, "#f5a810"],
  [FaChartColumn, "Analytics", 74, 40, "#a78bfa"], [FaGlobe, "Web", 2, 60, "#fb7185"],
  [FaGears, "Automation", 22, 74, "#4ade80"], [FaCreditCard, "Fintech", 58, 70, "#c084fc"],
];

const slides = [
  { banner: true },
  { title: "Go further with Optymal", text: "Software solutions and services for web, mobile, cloud and AI.", button: "Explore solutions", bg: "#f8f9f1" },
  { badge: "Services", title: "Apps that work on every screen", text: "Web and mobile development from first idea to launch and support.", button: "View services", bg: "linear-gradient(20deg,#e9e4ff,#a9a5c6)", image: "/phone.png" },
  { badge: "AI assistant", title: "Answers from your own documents", text: "A chatbot grounded in your portal content and approved files.", button: "Learn more", bg: "linear-gradient(20deg,#fff3d6,#cfe4fb)", image: "/robot.png" },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n) => setI((n + slides.length) % slides.length);
  const s = slides[i];

  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => go(i + 1), 6000);
    return () => clearTimeout(timer);
  }, [i, paused]);

  return (
    <section className={s.banner ? "hero is-banner" : "hero"} id="home" style={{ background: s.bg }}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {s.banner ? (
        <div className="banner" key="banner">
          <img className="light-only" src="/banner-light.jpg" alt="Optymal Gateway" />
          <img className="dark-only" src="/banner-dark.jpg" alt="Optymal Gateway" />
        </div>
      ) : (
        <div className="slide" key={i}>
          <div className="art">
            {s.image
              ? <img className="hero-img" src={s.image} alt="" />
              : tiles.map(([Icon, name, x, y, color], n) => (
                  <div key={name} className="tile"
                    style={{ left: `${x}%`, top: `${y}%`, "--c": color, animationDelay: `${-n * 0.7}s` }}>
                    <span><Icon /><small>{name}</small></span>
                  </div>
                ))}
          </div>
          <div className="copy">
            {s.badge && <span className="badge">{s.badge}</span>}
            <h1>{s.title}</h1>
            <p>{s.text}</p>
            <a className="btn" href="#solutions">{s.button}</a>
          </div>
        </div>
      )}
      <button className="arrow left" onClick={() => go(i - 1)} aria-label="Previous">‹</button>
      <button className="arrow right" onClick={() => go(i + 1)} aria-label="Next">›</button>
      <div className="controls">
        {slides.map((_, n) => (
          <button key={n} className={n === i ? "dot on" : "dot"} onClick={() => go(n)} aria-label={`Slide ${n + 1}`} />
        ))}
      </div>
    </section>
  );
}