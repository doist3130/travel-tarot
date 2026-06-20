import { makeGradient } from './gradients';

// [제목, 어울리는 여행지 분위기 태그] - 추천 시 가중치에 사용
const TITLES = [
  ['쉬고 싶다', 'relax'],
  ['새로운 걸 보고싶다', 'culture'],
  ['맛있는 걸 먹고싶다', 'food'],
  ['사진을 남기고싶다', 'scenic'],
  ['추억을 만들고싶다', null],
  ['혼자 있어보고싶다', 'relax'],
  ['자연을 보고싶다', 'nature'],
  ['다른 문화를 경험하고싶다', 'culture'],
  ['내가 어떤 사람인지 알고싶다', 'nature'],
  ['용기를 내보고싶다', 'adventure'],
  ['스트레스를 풀고 싶다', 'relax'],
  ['미래의 꿈을 찾고싶다', 'city'],
  ['새로운 내 모습을 보고싶다', 'adventure'],
  ['생각을 정리하고싶다', 'nature'],
  ['익숙한 환경에서 벗어나고싶다', 'adventure'],
];

export const purposeCards = TITLES.map(([title, tag], i) => ({
  id: `purpose-${i + 1}`,
  title,
  tag,
  gradient: makeGradient(i),
}));
