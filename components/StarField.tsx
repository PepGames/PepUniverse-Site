const STAR_COUNT = 96;

function seededRandom(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

export function StarField() {
  const random = seededRandom(20260811);
  const stars = Array.from({ length: STAR_COUNT }, (_, index) => ({
    id: index,
    x: (random() * 100).toFixed(3),
    y: (random() * 100).toFixed(3),
    size: (0.7 + random() * 1.9).toFixed(2),
    opacity: (0.18 + random() * 0.58).toFixed(2),
  }));

  return (
    <div className="star-field" aria-hidden="true">
      {stars.map((star) => (
        <span
          className="star"
          key={star.id}
          style={{
            "--star-x": `${star.x}%`,
            "--star-y": `${star.y}%`,
            "--star-size": `${star.size}px`,
            "--star-opacity": star.opacity,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
