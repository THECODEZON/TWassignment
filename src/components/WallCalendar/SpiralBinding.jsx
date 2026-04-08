export default function SpiralBinding() {
  return (
    <div className="wc-spiral">
      {Array.from({ length: 18 }).map((_, i) => (
        <div key={i} className="wc-spiral-dot" />
      ))}
    </div>
  );
}
