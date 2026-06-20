const DEFAULT_ORBS = [
  { w: 480, h: 480, c: 'rgba(175,161,232,.22)', t: '6%', l: '4%', anim: 'float1 13s ease-in-out infinite', blur: 24 },
  { w: 380, h: 380, c: 'rgba(191,198,209,.30)', b: '8%', r: '4%', anim: 'float2 16s ease-in-out infinite', blur: 24 },
  { w: 280, h: 280, c: 'rgba(16,26,58,.35)', t: '40%', r: '24%', anim: 'float3 11s ease-in-out infinite', blur: 18 },
  { w: 220, h: 220, c: 'rgba(191,198,209,.12)', b: '16%', l: '18%', anim: 'float1 19s ease-in-out infinite reverse', blur: 14 },
];

// 배경 holographic float 애니메이션 오브 (gaesong-mihak 패턴)
export default function FloatingOrbs({ orbs = DEFAULT_ORBS }) {
  return (
    <>
      {orbs.map((o, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: o.w,
            height: o.h,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${o.c} 0%, transparent 70%)`,
            top: o.t,
            bottom: o.b,
            left: o.l,
            right: o.r,
            animation: o.anim,
            filter: `blur(${o.blur}px)`,
            pointerEvents: 'none',
          }}
        />
      ))}
    </>
  );
}
