import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const SRC_BASE = 'C:/Users/User/Desktop/여행';
const OUT_DIR = path.resolve(import.meta.dirname, '..', 'public', 'images', 'destinations');

// 한글 파일명(확장자 제외) -> 데이터 slug
const NAME_TO_SLUG = {
  제주도: 'jeju', 부산: 'busan', 강릉: 'gangneung', 경주: 'gyeongju', 여수: 'yeosu',
  전주: 'jeonju', 속초: 'sokcho', 통영: 'tongyeong', 거제도: 'geoje', 담양: 'damyang',
  수원: 'suwon', 대전: 'daejeon', 광주: 'gwangju', 대구: 'daegu', 춘천: 'chuncheon',
  목포: 'mokpo', 울산: 'ulsan', 에버랜드: 'everland', 서울: 'seoul',
  도쿄: 'tokyo', 오사카: 'osaka', 방콕: 'bangkok', 다낭: 'danang', 발리: 'bali',
  파리: 'paris', 로마: 'rome', 프라하: 'prague', 싱가포르: 'singapore', 뉴욕: 'newyork',
  인터라켄: 'interlaken', 런던: 'london', 베를린: 'berlin', 코펜하겐: 'copenhagen',
  베이징: 'beijing', 울란바토르: 'gobidesert', 벤쿠버: 'vancouver', 시드니: 'sydney',
  카이로: 'cairo', 두바이: 'dubai',
};

const MAGICK = 'C:/Program Files/ImageMagick-7.1.2-Q16-HDRI/magick.exe';

fs.mkdirSync(OUT_DIR, { recursive: true });

const results = [];
for (const sub of ['국내', '해외']) {
  const dir = path.join(SRC_BASE, sub);
  for (const file of fs.readdirSync(dir)) {
    const ext = path.extname(file);
    const base = path.basename(file, ext);
    const slug = NAME_TO_SLUG[base];
    if (!slug) {
      results.push([sub, file, 'NO_SLUG_MATCH']);
      continue;
    }
    const srcPath = path.join(dir, file);
    const destPath = path.join(OUT_DIR, `${slug}.jpg`);
    try {
      if (ext.toLowerCase() === '.jpg' || ext.toLowerCase() === '.jpeg') {
        fs.copyFileSync(srcPath, destPath);
      } else {
        execFileSync(MAGICK, [srcPath, destPath]);
      }
      results.push([sub, file, `OK -> ${slug}.jpg`]);
    } catch (e) {
      results.push([sub, file, `ERROR: ${e.message}`]);
    }
  }
}

for (const [sub, file, status] of results) {
  console.log(`${sub.padEnd(4)} ${file.padEnd(20)} ${status}`);
}
console.log(`\n총 매핑된 slug 수: ${Object.keys(NAME_TO_SLUG).length}, 처리된 파일 수: ${results.filter(r => r[2].startsWith('OK')).length}`);
