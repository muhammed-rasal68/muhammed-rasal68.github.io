import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import FullscreenButton from "./FullscreenButton";
import { useBackground } from "../backgrounds";

const Stopwatch = () => {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const { background } = useBackground();

  const toggle = () => setRunning((r) => !r);
  const reset = () => {
    setRunning(false);
    setSeconds(0);
  };

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  const format = (s) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div
      className="page stopwatch-page"
      style={{ backgroundImage: `url("${background}")` }}
    >
      <Link to="/" className="back-btn">
        ← Back
      </Link>
      <FullscreenButton />
      <div className="stopwatch-display">{format(seconds)}</div>
      <div className="stopwatch-controls">
        <button className="btn" onClick={toggle}>
          {running ? "Pause" : "Start"}
        </button>
        <button className="btn" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
};

export default Stopwatch;
