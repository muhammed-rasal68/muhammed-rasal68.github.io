import { useState, useEffect, useCallback } from "react";

const FullscreenButton = () => {
  const [isFullscreen, setIsFullscreen] = useState(
    !!document.fullscreenElement
  );

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen();
    }
  }, []);

  const handleChange = useCallback(() => {
    setIsFullscreen(!!document.fullscreenElement);
  }, []);

  const handleKeydown = useCallback(
    (e) => {
      if (e.key === "Escape" && document.fullscreenElement) {
        document.exitFullscreen();
      }
    },
    []
  );

  useEffect(() => {
    document.addEventListener("fullscreenchange", handleChange);
    document.addEventListener("webkitfullscreenchange", handleChange);
    document.addEventListener("keydown", handleKeydown);
    return () => {
      document.removeEventListener("fullscreenchange", handleChange);
      document.removeEventListener("webkitfullscreenchange", handleChange);
      document.removeEventListener("keydown", handleKeydown);
    };
  }, [handleChange, handleKeydown]);

  return (
    <button
      className="fullscreen-btn"
      onClick={toggleFullscreen}
      aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
    >
      {isFullscreen ? "✕" : "⛶"}
    </button>
  );
};

export default FullscreenButton;
