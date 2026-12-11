import "./Loader.css";

export default function OrbLoader({ label = "Loading", size = 120 }) {
  return (
    <div className="orb-scene" style={{ "--orb-size": `${size}px` }}>
      <div className="orb-bounce">
        <div className="orb">
          <div className="orb-hub"></div>
        </div>
      </div>
      <div className="orb-shadow"></div>
      {label && (
        <p className="orb-label">
          {label}
          <span>...</span>
        </p>
      )}
    </div>
  );
}