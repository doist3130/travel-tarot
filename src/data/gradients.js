// 밤하늘·점성술 팔레트: 미드나잇 블루, 네이비 블랙, 실버, 라벤더
export const PALETTE = ['#AFA1E8', '#BFC6D1', '#101A3A', '#070B16'];

// 팔레트 4색을 순환 조합해 그래디언트를 생성
export function makeGradient(index) {
  const a = PALETTE[index % PALETTE.length];
  const b = PALETTE[(index + 1) % PALETTE.length];
  const c = PALETTE[(index + 2) % PALETTE.length];
  return `linear-gradient(135deg, ${a} 0%, ${b} 50%, ${c} 100%)`;
}
