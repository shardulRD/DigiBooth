import { useState } from 'react';
import styles from './ShareModal.module.css';

export default function ShareModal({ canvasRef, onClose, onDownload }) {
  const [copied, setCopied] = useState(false);

  const nativeShare = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob(async blob => {
      const file = new File([blob], 'photo-strip.jpg', { type: 'image/jpeg' });
      try {
        await navigator.share({ files: [file], title: 'My PhotoBooth Strip', text: 'Check out my photo strip! 📸' });
      } catch { onDownload(); }
    }, 'image/jpeg', 0.95);
  };

  const copyImage = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      canvas.toBlob(async blob => {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }, 'image/png');
    } catch { onDownload(); }
  };

  return (
    <div className={styles.bg} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.box}>
        <button className={styles.close} onClick={onClose}>✕</button>
        <h2 className={styles.title}>Share Your Strip</h2>
        <div className={styles.preview}>
          <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: 'auto', maxHeight: 260, objectFit: 'contain' }} />
        </div>
        <div className={styles.btns}>
          {typeof navigator.share === 'function' && (
            <button className={styles.btn} onClick={nativeShare}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
              </svg>
              Share via Device
            </button>
          )}
          <button className={`${styles.btn} ${copied ? styles.btnOk : ''}`} onClick={copyImage}>
            {copied ? '✓ Copied!' : 'Copy Image'}
          </button>
          <button className={styles.btn} onClick={onDownload}>Download JPEG</button>
        </div>
      </div>
    </div>
  );
}
