import { useEffect } from "react";

export default function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="splash">
      <h1 className="logo">FINTRACK</h1>

      <div className="runner">
        🏃
      </div>
      <div className="loading-bar">
  <div className="loading-fill"></div>
</div>

      <p>Loading your finance world...</p>
    </div>
  );
}