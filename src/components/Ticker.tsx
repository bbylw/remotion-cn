const items = [
  "Agent Skills",
  "Remotion Studio",
  "Elements",
  "Player",
  "Lambda",
  "Editor Starter",
  "Mediabunny",
  "remotion.media",
];

function Star() {
  return (
    <svg className="ticker-star" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2c.6 5.4 4 8.8 10 10-6 1.2-9.4 4.6-10 10-.6-5.4-4-8.8-10-10 6-1.2 9.4-4.6 10-10z"
        fill="currentColor"
      />
    </svg>
  );
}

function Group() {
  return (
    <div className="ticker-group">
      {items.map((item) => (
        <span className="ticker-item" key={item}>
          {item}
          <Star />
        </span>
      ))}
    </div>
  );
}

export function Ticker() {
  return (
    <div className="ticker-wrap" aria-hidden="true">
      <div className="ticker">
        <div className="ticker-track">
          <Group />
          <Group />
        </div>
      </div>
    </div>
  );
}
