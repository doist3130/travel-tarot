import { useState } from 'react';
import { Link } from 'react-router-dom';
import { crisisCards } from '../data/crisisCards';
import { useReveal } from '../hooks/useReveal';
import FloatingOrbs from '../components/FloatingOrbs';
import Starfield from '../components/Starfield';
import Modal from '../components/Modal';

function pickRandomExcluding(list, excludeId) {
  const pool = excludeId ? list.filter((c) => c.id !== excludeId) : list;
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function Crisis() {
  const [current, setCurrent] = useState(null);

  useReveal([current]);

  function handleDraw() {
    const next = pickRandomExcluding(crisisCards, current?.id);
    setCurrent(next);
  }

  return (
    <section
      style={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        background: '#070B16',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '64px 24px',
      }}
    >
      <Starfield />
      <FloatingOrbs />
      <div style={{ maxWidth: 640, margin: '0 auto', position: 'relative', zIndex: 1, textAlign: 'center', width: '100%' }}>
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
          CRISIS · 위기 상황 뽑기
        </p>
        <h1
          className="holo-text"
          style={{
            fontFamily: "'HsBombaram30', cursive",
            fontSize: 'clamp(32px,6vw,54px)',
            fontWeight: 400,
            marginBottom: 48,
          }}
        >
          여행 중 닥칠 위기를
          <br />
          미리 점쳐보세요
        </h1>

        <div
          className="tarot-card"
          onClick={handleDraw}
          style={{ marginBottom: 40, marginLeft: 'auto', marginRight: 'auto', maxWidth: 320 }}
        >
          <div style={{ height: 4, background: 'linear-gradient(90deg,#AFA1E8,#BFC6D1,#101A3A,#AFA1E8)' }} />
          <div style={{ flex: 1, padding: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p
              style={{
                fontFamily: "'HsBombaram30', sans-serif",
                fontSize: 14,
                fontWeight: 300,
                color: 'rgba(191,198,209,.4)',
              }}
            >
              카드를 눌러 위기 상황을 뽑아보세요
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
          <button type="button" className="btn-secondary" onClick={handleDraw}>
            위기 상황 뽑기
          </button>
        </div>

        {current && (
          <Modal onClose={() => setCurrent(null)}>
            <div className="result-card">
              <div style={{ height: 4, background: current.gradient }} />
              <div style={{ padding: '64px 32px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 180 }}>
                <p
                  style={{
                    fontFamily: "'MemomentKkukkukk', cursive",
                    fontSize: 'clamp(26px,4vw,38px)',
                    lineHeight: 1.5,
                    color: '#BFC6D1',
                    wordBreak: 'keep-all',
                    textAlign: 'center',
                  }}
                >
                  {current.text}
                </p>
              </div>
            </div>
            <div style={{ textAlign: 'center', marginTop: 28 }}>
              <button type="button" className="btn-primary" onClick={handleDraw}>
                다시 뽑기
              </button>
            </div>
          </Modal>
        )}
      </div>
    </section>
  );
}
