import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LAYOUTS, drawThumbToCanvas } from '../utils/stripUtils';
import styles from './Layouts.module.css';

export default function Layouts({ curLayout, onSelect }) {
  const [selected, setSelected] = useState(curLayout || 0);
  const navigate = useNavigate();
  const thumbRefs = useRef([]);

  useEffect(() => {
    LAYOUTS.forEach((layout, i) => {
      const canvas = thumbRefs.current[i];
      if (canvas) drawThumbToCanvas(canvas, layout);
    });
  }, []);

  const confirm = () => {
    if (onSelect) onSelect(selected);
    navigate('/shoot');
  };

  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <div className={styles.header}>
          <h1 className={styles.title}>Strip Layouts</h1>
          <button className={styles.backBtn} onClick={() => navigate('/shoot')}>← Back to Shoot</button>
        </div>
        <p className={styles.sub}>Choose your frame — tap to select, then confirm ✨</p>

        <div className={styles.grid}>
          {LAYOUTS.map((l, i) => (
            <div key={l.id} className={`${styles.thumb} ${selected === i ? styles.thumbSel : ''}`} onClick={() => setSelected(i)}>
              <div className={styles.canvasWrap}>
                <canvas ref={el => (thumbRefs.current[i] = el)} />
                {selected === i && <div className={styles.badge}>✓</div>}
              </div>
              <div className={styles.name}>{l.name}</div>
            </div>
          ))}
        </div>

        <button className={styles.confirmBtn} onClick={confirm}>Use This Layout →</button>
      </div>
    </div>
  );
}
