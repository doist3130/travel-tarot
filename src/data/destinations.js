import { makeGradient } from './gradients';

// [slug, 이름, 분위기 태그들]
const DOMESTIC = [
  ['jeju', '제주도', ['nature']],
  ['busan', '부산', ['city', 'food']],
  ['gangneung', '강릉', ['nature', 'relax']],
  ['gyeongju', '경주', ['culture']],
  ['yeosu', '여수', ['scenic', 'food']],
  ['jeonju', '전주', ['culture', 'food']],
  ['sokcho', '속초', ['nature']],
  ['tongyeong', '통영', ['scenic', 'food']],
  ['geoje', '거제도', ['nature']],
  ['damyang', '담양', ['nature']],
  ['suwon', '수원', ['culture']],
  ['daejeon', '대전', ['city']],
  ['gwangju', '광주', ['culture']],
  ['daegu', '대구', ['city', 'food']],
  ['chuncheon', '춘천', ['nature', 'food']],
  ['mokpo', '목포', ['food', 'scenic']],
  ['ulsan', '울산', ['city']],
  ['everland', '에버랜드(용인)', ['adventure']],
  ['seoul', '서울', ['city', 'culture']],
];

const INTERNATIONAL = [
  ['tokyo', '도쿄', ['city', 'food']],
  ['osaka', '오사카', ['food', 'city']],
  ['bangkok', '방콕', ['culture', 'food']],
  ['danang', '다낭', ['relax', 'nature']],
  ['bali', '발리', ['nature', 'relax']],
  ['paris', '파리', ['culture', 'scenic']],
  ['rome', '로마', ['culture']],
  ['prague', '프라하', ['scenic', 'culture']],
  ['singapore', '싱가포르', ['city']],
  ['newyork', '뉴욕', ['city', 'adventure']],
  ['interlaken', '인터라켄', ['nature', 'adventure']],
  ['london', '런던', ['city', 'culture']],
  ['berlin', '베를린', ['city', 'culture']],
  ['copenhagen', '코펜하겐', ['city', 'relax']],
  ['beijing', '베이징', ['culture']],
  ['gobidesert', '고비사막(울란바토르)', ['nature', 'adventure']],
  ['vancouver', '벤쿠버', ['nature', 'city']],
  ['sydney', '시드니', ['city', 'nature']],
  ['cairo', '카이로', ['culture', 'adventure']],
  ['dubai', '두바이', ['city', 'adventure']],
];

function buildList(entries, type, offset) {
  return entries.map(([slug, name, tags], i) => ({
    id: `${type}-${slug}`,
    name,
    type,
    tags,
    image: `/images/destinations/${slug}.jpg`,
    gradient: makeGradient(i + offset),
  }));
}

export const domesticDestinations = buildList(DOMESTIC, 'domestic', 0);
export const internationalDestinations = buildList(INTERNATIONAL, 'international', 1);

export const allDestinations = [...domesticDestinations, ...internationalDestinations];
