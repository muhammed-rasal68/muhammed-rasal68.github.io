import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import FullscreenButton from "./FullscreenButton";
import { useBackground } from "../backgrounds";

const Timer = () => {
  const { background } = useBackground();
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [alarm, setAlarm] = useState(false);
  const [customMin, setCustomMin] = useState("");
  const [customSec, setCustomSec] = useState("");
  const audioRef = useRef(null);

  const start = () => setRunning(true);
  const stop = () => setRunning(false);
  const reset = () => {
    setRunning(false);
    setSeconds(0);
    setAlarm(false);
  };
  const dismissAlarm = () => setAlarm(false);

  const preset = (s) => {
    setSeconds(s);
    setRunning(true);
    setAlarm(false);
  };

  const setCustom = () => {
    const m = parseInt(customMin || "0", 10);
    const s = parseInt(customSec || "0", 10);
    const total = m * 60 + s;
    if (total > 0) {
      setSeconds(total);
      setRunning(true);
      setAlarm(false);
    }
  };

  useEffect(() => {
    if (seconds <= 0 && running) {
      setRunning(false);
      setAlarm(true);
      if (audioRef.current) audioRef.current.play();
      return;
    }
    if (!running || seconds <= 0) return;
    const id = setInterval(() => setSeconds((s) => Math.max(s - 1, 0)), 1000);
    return () => clearInterval(id);
  }, [running, seconds]);

  const format = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  const hasTime = seconds > 0;

  return (
    <div
      className="page timer-page"
      style={{ backgroundImage: `url("${background}")` }}
    >
      <Link to="/" className="back-btn">
        ← Back
      </Link>
      <FullscreenButton />
      <div className="timer-display">{format(seconds)}</div>
      {alarm && (
        <div className="alarm">
          <span>Time's up!</span>
          <button className="btn" onClick={dismissAlarm}>
            Dismiss
          </button>
        </div>
      )}
      {!hasTime && !alarm && (
        <>
          <div className="custom-time">
            <input
              type="number"
              placeholder="min"
              value={customMin}
              onChange={(e) => setCustomMin(e.target.value)}
              min="0"
            />
            <input
              type="number"
              placeholder="sec"
              value={customSec}
              onChange={(e) => setCustomSec(e.target.value)}
              min="0"
            />
            <button className="btn" onClick={setCustom}>
              Set
            </button>
          </div>
          <div className="presets">
            <button className="btn" onClick={() => preset(300)}>
              5min
            </button>
            <button className="btn" onClick={() => preset(600)}>
              10min
            </button>
            <button className="btn" onClick={() => preset(1500)}>
              25min
            </button>
          </div>
        </>
      )}
      <div className="controls">
        {hasTime ? (
          <>
            <button className="btn" onClick={running ? stop : start}>
              {running ? "Stop" : "Start"}
            </button>
            <button className="btn" onClick={reset}>
              Reset
            </button>
          </>
        ) : (
          <button
            className="btn"
            onClick={setCustom}
            disabled={!(customMin || customSec)}
          >
            Start
          </button>
        )}
      </div>
      <audio ref={audioRef} src="https://actions.google.com/sounds/v1/alarms/beep_short.ogg" />
    </div>
  );
};

export default Timer;
