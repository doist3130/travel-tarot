import { makeGradient } from './gradients';

const DOMESTIC = [
  ['jeju', '제주도'],
  ['busan', '부산'],
  ['gangneung', '강릉'],
  ['gyeongju', '경주'],
  ['yeosu', '여수'],
  ['jeonju', '전주'],
  ['sokcho', '속초'],
  ['tongyeong', '통영'],
  ['geoje', '거제도'],
  ['damyang', '담양'],
  ['suwon', '수원'],
  ['daejeon', '대전'],
  ['gwangju', '광주'],
  ['daegu', '대구'],
  ['chuncheon', '춘천'],
  ['mokpo', '목포'],
  ['ulsan', '울산'],
  ['everland', '에버랜드(용인)'],
  ['seoul', '서울'],
];

const INTERNATIONAL = [
  ['tokyo', '도쿄'],
  ['osaka', '오사카'],
  ['bangkok', '방콕'],
  ['danang', '다낭'],
  ['bali', '발리'],
  ['paris', '파리'],
  ['rome', '로마'],
  ['prague', '프라하'],
  ['singapore', '싱가포르'],
  ['newyork', '뉴욕'],
  ['interlaken', '인터라켄'],
  ['london', '런던'],
  ['berlin', '베를린'],
  ['copenhagen', '코펜하겐'],
  ['beijing', '베이징'],
  ['gobidesert', '고비사막(울란바토르)'],
  ['vancouver', '벤쿠버'],
  ['sydney', '시드니'],
  ['cairo', '카이로'],
  ['dubai', '두바이'],
];

function buildList(entries, type, offset) {
  return entries.map(([slug, name], i) => ({
    id: `${type}-${slug}`,
    name,
    type,
    image: `/images/destinations/${slug}.jpg`,
    gradient: makeGradient(i + offset),
  }));
}

export const domesticDestinations = buildList(DOMESTIC, 'domestic', 0);
export const internationalDestinations = buildList(INTERNATIONAL, 'international', 1);

export const allDestinations = [...domesticDestinations, ...internationalDestinations];
