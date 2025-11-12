import React from 'react';
import './css/FloatingAsciiBackground.css';

export const FloatingAsciiBackground = () => {
  const symbols = ["*", ".", "'"];
  const numStars = 80;

  const stars = Array.from({ length: numStars }).map((_, i) => {
    return (
<span className="ascii-star"
  key={i}
  style={{
    position: "absolute",
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`
  }}
>
  {symbols[Math.floor(Math.random() * symbols.length)]}
</span>
    );
  });

  return <div className="ascii-bg">{stars}</div>;
};
