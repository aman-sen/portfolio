import { useEffect, useRef, useState } from "react";

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const intervalRef = useRef(null);

  const phases = ["Initializing...", "Loading portfolio...", "Almost ready...", "Welcome."];
  const phase =
    progress < 30 ? 0 : progress < 60 ? 1 : progress < 90 ? 2 : 3;

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      progressRef.current += 2;
      if (progressRef.current >= 100) {
        progressRef.current = 100;
        clearInterval(intervalRef.current);
        setProgress(100);
        setTimeout(onDone, 400);
      } else {
        setProgress(progressRef.current);
      }
    }, 20);

    return () => clearInterval(intervalRef.current);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="fixed inset-0 z-[100] bg-[#0a0a0a] flex flex-col items-center justify-center">
      <div className="text-center mb-10">
        <p className="font-syne font-bold text-5xl mb-2">
          <span className="text-accent">A</span>
          <span className="text-primary">S</span>
        </p>
        <p className="font-mono text-xs text-muted">{phases[phase]}</p>
      </div>

      {/* Progress bar */}
      <div className="w-48 h-px bg-white/[0.08] relative overflow-hidden rounded-full">
        <div
          className="absolute left-0 top-0 h-full bg-accent rounded-full"
          style={{ width: `${progress}%`, transition: "width 0.05s linear" }}
        />
      </div>

      <p className="font-mono text-xs text-muted/40 mt-3">{progress}%</p>
    </div>
  );
}
