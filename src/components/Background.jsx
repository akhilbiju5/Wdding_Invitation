import { useEffect, useState } from "react";

export default function Background({ photos }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (photos.length < 2) return undefined;
    const id = setInterval(() => setI((n) => (n + 1) % photos.length), 6000);
    return () => clearInterval(id);
  }, [photos.length]);

  if (!photos.length) return null;
  return (
    <div className="bg" aria-hidden="true">
      {photos.map((src, n) => (
        <div
          key={src}
          className={n === i ? "bg-img on" : "bg-img"}
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}
      <div className="bg-shade" />
    </div>
  );
}