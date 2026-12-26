import { useState } from "react";
import { BACKGROUNDS } from "../backgrounds";

const BackgroundPicker = ({ background, onSelect, onRandom }) => {
  const [open, setOpen] = useState(false);

  const select = (bg) => {
    onSelect(bg);
    setOpen(false);
  };

  return (
    <>
      <button
        className="bg-toggle-btn"
        onClick={() => setOpen(true)}
        aria-label="Choose background"
      >
        Background
      </button>
      {open && (
        <div className="bg-picker-overlay" onClick={() => setOpen(false)}>
          <div className="bg-picker" onClick={(e) => e.stopPropagation()}>
            <div className="bg-picker-header">
              <h2>Choose a background</h2>
              <div className="bg-picker-actions">
                <button className="bg-action-btn" onClick={onRandom}>
                  Random
                </button>
                <button
                  className="bg-action-btn"
                  onClick={() => setOpen(false)}
                >
                  Close
                </button>
              </div>
            </div>
            <div className="bg-picker-grid">
              {BACKGROUNDS.map((bg, i) => (
                <button
                  key={bg}
                  className={`bg-thumb${bg === background ? " selected" : ""}`}
                  onClick={() => select(bg)}
                  aria-label={`Background ${i + 1}`}
                >
                  <img src={bg} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BackgroundPicker;
