import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import FullscreenButton from "./FullscreenButton";
import BackgroundPicker from "./BackgroundPicker";
import { useBackground } from "../backgrounds";

const Home = () => {
  const [time, setTime] = useState(() => new Date().toLocaleTimeString());
  const { background, setBackground, randomBackground } = useBackground();

  useEffect(() => {
    const id = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="page home-page"
      style={{ backgroundImage: `url("${background}")` }}
    >
      <FullscreenButton />
      <BackgroundPicker
        background={background}
        onSelect={setBackground}
        onRandom={randomBackground}
      />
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
