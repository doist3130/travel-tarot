import { useState } from 'react';
import { Link } from 'react-router-dom';
import { purposeCards } from '../data/purposeCards';
import { domesticDestinations, internationalDestinations } from '../data/destinations';
import { useReveal } from '../hooks/useReveal';
import FloatingOrbs from '../components/FloatingOrbs';
import Starfield from '../components/Starfield';
import DestinationImage from '../components/DestinationImage';
import Modal from '../components/Modal';

const MAX_SELECT = 3;
const TAG_WEIGHT = 3; // 선택한 목적과 태그가 맞을 때마다 가중치를 이만큼 더해줌

// 선택한 목적 카드의 태그와 겹치는 여행지가 더 자주(완전히는 아니고) 뽑히도록 가중치 랜덤 추출
function weightedPick(list, matchTags) {
  const weights = list.map((dest) => {
    const matches = (dest.tags || []).filter((t) => matchTags.includes(t)).length;
    return 1 + matches * TAG_WEIGHT;
  });
  const total = weights.reduce((sum, w) => sum + w, 0);
  let r = Math.random() * total;
  for (let i = 0; i < list.length; i++) {
    r -= weights[i];
    if (r <= 0) return list[i];
  }
  return list[list.length - 1];
}

export default function Destiny() {
  const [selected, setSelected] = useState([]);
  const [result, setResult] = useState(null);
  const [zoomImage, setZoomImage] = useState(null);

  useReveal([result]);

  function toggleCard(id) {
    setSelected((prev) => {
      if (prev.includes(id)) {
        return prev.filter((c) => c !== id);
      }
      if (prev.length >= MAX_SELECT) {
        return prev;
      }
      return [...prev, id];
    });
  }

  function handleRecommend() {
    const matchTags = selected
      .map((id) => purposeCards.find((c) => c.id === id)?.tag)
      .filter(Boolean);
    const domestic = weightedPick(domesticDestinations, matchTags);
    const international = weightedPick(internationalDestinations, matchTags);
    setResult({ domestic, international });
  }

  function handleReset() {
    setSelected([]);
    setResult(null);
  }

  return (
    <section
      style={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        background: '#070B16',
        padding: '64px 24px 100px',
      }}
    >
      <Starfield />
      <FloatingOrbs />
      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <Link
          to="/"
          style={{
            display: 'inline-block',
            marginBottom: 28,
            fontFamily: "'HsBombaram30', sans-serif",
            fontSize: 12,
            color: 'rgba(191,198,209,.45)',
            textDecoration: 'none',
          }}
        >
          ← 홈으로
        </Link>

        <p
          style={{
            fontFamily: "'HsBombaram30', sans-serif",
            fontSize: 11,
            letterSpacing: '.22em',
            fontWeight: 300,
            color: 'rgba(191,198,209,.35)',
            marginBottom: 14,
          }}
        >
          DESTINY · 목적 카드 뽑기
        </p>
        <h1
          className="holo-text"
          style={{
            fontFamily: "'HsBombaram30', cursive",
            fontSize: 'clamp(36px,6vw,64px)',
            fontWeight: 400,
            marginBottom: 16,
          }}
        >
          마음이 향하는 카드 3장을 골라보세요
        </h1>
        <p
          style={{
            fontFamily: "'HsBombaram30', sans-serif",
            fontSize: 14,
            fontWeight: 300,
            color: 'rgba(191,198,209,.5)',
            marginBottom: 40,
          }}
        >
          선택 {selected.length} / {MAX_SELECT}
        </p>

        <div className="purpose-grid" style={{ marginBottom: 48 }}>
          {purposeCards.map((card) => {
            const isSelected = selected.includes(card.id);
            const isDisabled = !isSelected && selected.length >= MAX_SELECT;
            return (
              <div
                key={card.id}
                className={`tarot-card reveal is-visible ${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}`}
                onClick={() => !isDisabled && toggleCard(card.id)}
              >
                <div style={{ height: 4, background: card.gradient }} />
                <div style={{ flex: 1, padding: '30px 14px 22px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <p
                    style={{
                      fontFamily: "'MemomentKkukkukk', cursive",
                      fontSize: 19,
                      lineHeight: 1.5,
                      color: '#BFC6D1',
                      textAlign: 'center',
                      wordBreak: 'keep-all',
                    }}
                  >
                    {card.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginBottom: 60 }}>
          <button
            type="button"
            className="btn-primary"
            disabled={selected.length !== MAX_SELECT}
            onClick={handleRecommend}
          >
            추천받기
          </button>
          {selected.length > 0 && !result && (
            <button type="button" className="btn-secondary" onClick={handleReset}>
              다시 뽑기
            </button>
          )}
        </div>

        {result && (
          <Modal onClose={handleReset}>
            <p
              style={{
                fontFamily: "'HsBombaram30', sans-serif",
                fontSize: 11,
                letterSpacing: '.22em',
                fontWeight: 300,
                color: 'rgba(191,198,209,.45)',
                marginBottom: 20,
                textAlign: 'center',
              }}
            >
              당신에게 어울리는 여행지
            </p>
            <div className="result-grid">
              {[result.domestic, result.international].map((dest) => (
                <div key={dest.id} className="result-card">
                  <div
                    onClick={() => setZoomImage(dest)}
                    style={{ cursor: 'zoom-in' }}
                  >
                    <DestinationImage
                      src={dest.image}
                      alt={dest.name}
                      gradient={dest.gradient}
                      style={{ width: '100%', height: 220, display: 'block' }}
                    />
                  </div>
                  <div style={{ padding: '20px 22px' }}>
                    <p
                      style={{
                        fontFamily: "'MemomentKkukkukk', cursive",
                        fontSize: 12,
                        letterSpacing: '.1em',
                        color: 'rgba(191,198,209,.45)',
                        marginBottom: 6,
                      }}
                    >
                      {dest.type === 'domestic' ? '국내' : '해외'}
                    </p>
                    <p
                      style={{
                        fontFamily: "'MemomentKkukkukk', cursive",
                        fontSize: 28,
                        color: '#BFC6D1',
                      }}
                    >
                      {dest.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: 28 }}>
              <button type="button" className="btn-primary" onClick={handleReset}>
                다시 뽑기
              </button>
            </div>
          </Modal>
        )}

        {zoomImage && (
          <Modal onClose={() => setZoomImage(null)}>
            <img
              src={zoomImage.image}
              alt={zoomImage.name}
              style={{
                display: 'block',
                width: '100%',
                maxHeight: '78vh',
                objectFit: 'contain',
                borderRadius: 12,
                boxShadow: '0 20px 50px rgba(0,0,0,.5)',
              }}
            />
            <p
              style={{
                fontFamily: "'MemomentKkukkukk', cursive",
                fontSize: 20,
                color: '#BFC6D1',
                textAlign: 'center',
                marginTop: 16,
              }}
            >
              {zoomImage.name}
            </p>
          </Modal>
        )}
      </div>
    </section>
  );
}
