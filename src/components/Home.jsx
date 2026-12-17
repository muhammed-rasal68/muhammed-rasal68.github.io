import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import FullscreenButton from "./FullscreenButton";

const Home = () => {
  const [time, setTime] = useState(() => new Date().toLocaleTimeString());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="page home-page">
      <FullscreenButton />
      <div className="big-time">{time}</div>
      <div className="buttons">
        <Link to="/stopwatch" className="btn">
          Stop Watch
        </Link>
        <Link to="/timer" className="btn">
          Timer
        </Link>
      </div>
    </div>
  );
};

export default Home;
