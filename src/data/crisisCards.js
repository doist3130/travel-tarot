import { makeGradient } from './gradients';

const TEXTS = [
  '비가 엄청 온다',
  '길을 잃었다',
  '음식이 생각보다 입에 안 맞는다',
  '친구와 가고 싶은 곳이 다르다',
  '돈을 예상보다 많이 썼다',
  '숙소가 사진이랑 다르다',
  '계획한 장소가 문을 닫았다',
  '핸드폰 배터리 5% 남았다',
  '말이 잘 안 통해서 주문이 어렵다',
];

export const crisisCards = TEXTS.map((text, i) => ({
  id: `crisis-${i + 1}`,
  text,
  gradient: makeGradient(i + 2),
}));
