import { useState } from 'react';

// 이미지 로드 실패 시 그래디언트 배경 + 여행지 이름 텍스트로 폴백
export default function DestinationImage({ src, alt, gradient, style }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        style={{
          ...style,
          background: gradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <span
          style={{
            fontFamily: "'MemomentKkukkukk', cursive",
            fontSize: 18,
            fontWeight: 700,
            color: '#070B16',
            padding: '0 12px',
          }}
        >
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      style={{ ...style, objectFit: 'cover' }}
    />
  );
}
