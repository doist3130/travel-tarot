import { makeGradient } from './gradients';

const TITLES = [
  '쉬고 싶다',
  '새로운 걸 보고싶다',
  '맛있는 걸 먹고싶다',
  '사진을 남기고싶다',
  '추억을 만들고싶다',
  '혼자 있어보고싶다',
  '자연을 보고싶다',
  '다른 문화를 경험하고싶다',
  '내가 어떤 사람인지 알고싶다',
  '용기를 내보고싶다',
  '스트레스를 풀고 싶다',
  '미래의 꿈을 찾고싶다',
  '새로운 내 모습을 보고싶다',
  '생각을 정리하고싶다',
  '익숙한 환경에서 벗어나고싶다',
];

export const purposeCards = TITLES.map((title, i) => ({
  id: `purpose-${i + 1}`,
  title,
  gradient: makeGradient(i),
}));
