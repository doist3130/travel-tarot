import { useState } from 'react';

function generateStars(count) {
  const stars = [];
  for (let i = 0; i < count; i++) {
    const r = Math.random();
    stars.push({
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: r < 0.12 ? 3 : r < 0.45 ? 2 : 1,
      delay: Math.random() * 6,
      duration: 3 + Math.random() * 4,
    });
  }
  return stars;
}

// 밤하늘 배경에 반짝이는 별 입자
export default function Starfield({ count = 80 }) {
  const [stars] = useState(() => generateStars(count));

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {stars.map((s, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            borderRadius: '50%',
            background: '#BFC6D1',
            boxShadow: '0 0 4px rgba(191,198,209,.9)',
            animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
