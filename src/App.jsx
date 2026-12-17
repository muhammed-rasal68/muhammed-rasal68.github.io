import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Stopwatch from "./components/Stopwatch";
import Timer from "./components/Timer";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="stopwatch" element={<Stopwatch />} />
        <Route path="timer" element={<Timer />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;