import { useEffect, useRef, useState } from "react";

export default function Loader() {
  const [show, setShow] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const video = useRef(null);

  function finish() {
    setLeaving(true);
    setTimeout(() => setShow(false), 600);
  }

  useEffect(() => {
    const v = video.current;
    v.muted = true; // browsers only autoplay muted video
    v.play().catch(() => console.warn("Loader video could not autoplay"));
    const timer = setTimeout(finish, 7000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;
  return (
    <div className={leaving ? "loader leaving" : "loader"}>
      <video ref={video} src="/loader-v2.mp4" autoPlay muted playsInline preload="auto"
        onEnded={finish} onError={() => console.warn("Check that public/loader.mp4 exists")} />
      <button onClick={finish}>Skip</button>
    </div>
  );
}