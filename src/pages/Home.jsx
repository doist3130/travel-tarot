import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';
import FloatingOrbs from '../components/FloatingOrbs';
import Starfield from '../components/Starfield';

export default function Home() {
  useReveal();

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
        padding: '80px 24px',
      }}
    >
      <Starfield />
      <FloatingOrbs />
      <div style={{ textAlign: 'center', position: 'relative', zIndex: 1, maxWidth: 760 }}>
        <p
          style={{
            fontFamily: "'HsBombaram30', sans-serif",
            fontSize: 11,
            fontWeight: 300,
            letterSpacing: '.3em',
            color: 'rgba(191,198,209,.4)',
            marginBottom: 28,
            animation: 'fadeSlideUp .8s ease .1s both',
          }}
        >
          TRAVEL TAROT
        </p>
        <h1
          className="holo-text"
          style={{
            fontFamily: "'HsBombaram30', cursive",
            fontSize: 'clamp(56px,12vw,140px)',
            fontWeight: 400,
            lineHeight: 1.2,
            marginBottom: 24,
            animation: 'fadeSlideUp .8s ease .25s both',
          }}
        >
          여행지 타로
        </h1>
        <p
          style={{
            fontFamily: "'HsBombaram30', sans-serif",
            fontSize: 15,
            fontWeight: 300,
            lineHeight: 1.9,
            color: 'rgba(191,198,209,.55)',
            maxWidth: 420,
            margin: '0 auto 56px',
            animation: 'fadeSlideUp .8s ease .4s both',
          }}
        >
          마음이 가는 카드를 골라보세요.
          <br />
          여행이 답을 알고 있을지도 몰라요.
        </p>

        <div
          className="home-grid"
          style={{
            animation: 'fadeSlideUp .8s ease .55s both',
          }}
        >
          <Link
            to="/destiny"
            className="reveal is-visible nav-card"
            style={{ textDecoration: 'none', display: 'block' }}
          >
            <div style={{ height: 4, background: 'linear-gradient(90deg,#AFA1E8,#BFC6D1)' }} />
            <div style={{ padding: '36px 24px' }}>
              <p style={{ fontFamily: "'MemomentKkukkukk', cursive", fontSize: 30, color: '#BFC6D1', marginBottom: 10 }}>
                목적 카드 뽑기
              </p>
              <p style={{ fontFamily: "'HsBombaram30', sans-serif", fontSize: 13, fontWeight: 300, color: 'rgba(191,198,209,.5)' }}>
                3장을 골라 떠날 곳을 점쳐보세요
              </p>
            </div>
          </Link>

          <Link
            to="/crisis"
            className="reveal is-visible nav-card"
            style={{ textDecoration: 'none', display: 'block' }}
          >
            <div style={{ height: 4, background: 'linear-gradient(90deg,#BFC6D1,#101A3A)' }} />
            <div style={{ padding: '36px 24px' }}>
              <p style={{ fontFamily: "'MemomentKkukkukk', cursive", fontSize: 30, color: '#BFC6D1', marginBottom: 10 }}>
                위기 상황 뽑기
              </p>
              <p style={{ fontFamily: "'HsBombaram30', sans-serif", fontSize: 13, fontWeight: 300, color: 'rgba(191,198,209,.5)' }}>
                여행 중 생길 위기를 미리 점쳐보세요
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
