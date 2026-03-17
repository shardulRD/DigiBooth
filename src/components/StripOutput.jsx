import styles from './StripOutput.module.css';

export default function StripOutput({ canvasRef, stripReady }) {
  return (
    <div>
      {!stripReady && (
        <div className={styles.placeholder}>
          <div className={styles.phStrips}>
            {[0,1].map(i => (
              <div key={i} className={styles.phStrip}>
                <div className={styles.phCell}/><div className={styles.phCell}/><div className={styles.phCell}/>
              </div>
            ))}
          </div>
          <p>Your photo strip<br/>will appear here</p>
        </div>
      )}
      <div className={styles.outputWrap} style={{ display: stripReady ? 'block' : 'none' }}>
        <canvas ref={canvasRef} className={styles.canvas} />
      </div>
    </div>
  );
}
