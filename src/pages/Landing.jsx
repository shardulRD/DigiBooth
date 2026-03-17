import { useNavigate } from 'react-router-dom';
import styles from './Landing.module.css';

export default function Landing({ onEnterBooth }) {
  const navigate = useNavigate();

  const handleEnter = () => {
    if (onEnterBooth) onEnterBooth();
    navigate('/shoot');
  };

  return (
    <main className={styles.page}>
      {/* decorative layers */}
      <div className={styles.tornTop} />
      <div className={styles.discoScene}>
        <div className={styles.discoGroup}>
          <div className={styles.wire} style={{ right: 60, height: 55 }} />
          <div className={styles.wire} style={{ right: 100, height: 38 }} />
          <div className={styles.wire} style={{ right: 26, height: 74 }} />
          <div className={styles.ball} style={{ width: 46, height: 46, right: 35, top: 55 }} />
          <div className={styles.ball} style={{ width: 32, height: 32, right: 84, top: 38 }} />
          <div className={styles.ball} style={{ width: 22, height: 22, right: 16, top: 74 }} />
        </div>
      </div>
      <span className={styles.star} style={{ top: '22%', left: '18%', animationDelay: '.4s' }}>✦</span>
      <span className={styles.star} style={{ top: '35%', left: '9%',  animationDelay: '1.1s', fontSize: 11 }}>✦</span>
      <span className={styles.star} style={{ bottom: '22%', right: '14%', animationDelay: '.9s', fontSize: 20 }}>✦</span>

      {/* booth illustration */}
      <section className={styles.boothScene}>
        <div className={styles.signPegs}>
          <div className={styles.peg} /><div className={styles.peg} />
        </div>
        <div className={styles.bigSign}><h1>Photos</h1></div>

        <div className={styles.boothBox}>
          {/* left dark panel */}
          <div className={styles.boothLeft}>
            <div className={styles.boothLeftTitle}>Photos</div>
            <div className={styles.infoGrid}>
              <div className={styles.infoCard}>
                <div className={styles.stripIcon}>
                  <div className={styles.stripLine}/><div className={styles.stripLine}/><div className={styles.stripLine}/>
                </div>
                <div className={styles.infoLabel}>strips</div>
              </div>
              <div className={styles.infoCard}>
                <div className={styles.bigNum}>3</div>
                <div className={styles.infoLabel}>poses</div>
              </div>
              <div className={styles.infoCard}>
                <div className={styles.bigNum}>3</div>
                <div className={styles.infoLabel}>minutes</div>
              </div>
              <div className={styles.infoCard}>
                <div className={styles.freeTag}>FREE</div>
                <div className={`${styles.bigNum} ${styles.bigNumStar}`}>✦</div>
              </div>
            </div>
            <div className={styles.slotWrap}>
              <div className={styles.boothSlot} />
              <div className={styles.slotLabel}>photo slot</div>
            </div>
          </div>

          {/* right dark curtain side */}
          <div className={styles.boothRight}>
            <div className={styles.boothMirror} />
            <svg className={styles.curtainSvg} viewBox="0 0 200 320" preserveAspectRatio="none">
              {[20,55,90,125,160].map((x, i) => (
                <path key={i}
                  d={`M${x} 0 Q${x+12} 48 ${x-2} 96 Q${x-14} 140 ${x+4} 184 Q${x+18} 220 ${x} 260 Q${x-12} 290 ${x} 320`}
                  stroke="rgba(255,255,255,.12)" strokeWidth="2.5" fill="none"
                />
              ))}
            </svg>
            <div className={styles.checkFloor} />
            <div className={styles.stool}>
              <div className={styles.stoolSeat} />
              <div className={styles.stoolPole} />
              <div className={styles.stoolBase} />
            </div>
          </div>

          {/* footer */}
          <div className={styles.boothFoot}>
            <div className={styles.madeBy}>
              made by <a href="https://github.com/shardulRD" target="_blank" rel="noreferrer">@shardulRD</a>
            </div>
            <div className={styles.footSocial}>
              <a href="https://github.com/shardulRD" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/shardul-deshmukh-394874229/" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.ctaRow}>
        <button className={styles.ctaBtn} onClick={handleEnter}>Enter Booth →</button>
        <button className={`${styles.ctaBtn} ${styles.ctaOutline}`} onClick={() => navigate('/layouts')}>Strip Layouts</button>
      </div>

      <div className={styles.tornBot} />
    </main>
  );
}
