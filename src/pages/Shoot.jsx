import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCamera } from '../hooks/useCamera';
import { FILTERS, SKINS, LAYOUTS, renderStripToCanvas } from '../utils/stripUtils';
import ShareModal from '../components/ShareModal';
import StripOutput from '../components/StripOutput';
import styles from './Shoot.module.css';

const MAX_SHOTS = 3;
const CREDIT = '@shardulRD';

export default function Shoot({ initialLayout = 0, onLayoutChange }) {
  const navigate = useNavigate();
  const { videoRef, cameraReady, cameraError, startCamera, captureFrame } = useCamera();
  const outputCanvasRef = useRef(null);

  const [photos, setPhotos] = useState([]);
  const [shotsTaken, setShotsTaken] = useState(0);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('smile for the camera :)');
  const [countdown, setCountdown] = useState(null);
  const [flash, setFlash] = useState(false);
  const [stripReady, setStripReady] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [ejecting, setEjecting] = useState(false);

  // settings
  const [curFilter, setCurFilter] = useState('');
  const [curSkin, setCurSkin] = useState('silver');
  const [curLayout, setCurLayout] = useState(initialLayout);
  const [watermark, setWatermark] = useState('');
  const [wmPos, setWmPos] = useState('bottom-right');

  useEffect(() => { startCamera(); }, [startCamera]);

  const getLiveFilter = useCallback(() => curFilter, [curFilter]);

  // countdown helper
  const runCountdown = (n) => new Promise(res => {
    let c = n;
    const tick = () => {
      setCountdown(c);
      c--;
      if (c < 0) { setCountdown(null); res(); return; }
      setTimeout(tick, 1000);
    };
    tick();
  });

  const sleep = ms => new Promise(r => setTimeout(r, ms));

  const triggerFlash = async () => {
    setFlash(true);
    await sleep(100);
    setFlash(false);
  };

  const startSession = async () => {
    if (busy) return;
    setBusy(true);
    setPhotos([]);
    setShotsTaken(0);
    setStripReady(false);
    const captured = [];

    for (let i = 0; i < MAX_SHOTS; i++) {
      setStatus(`Pose ${i + 1} of ${MAX_SHOTS} — ready?`);
      await runCountdown(3);
      let f = curFilter;
      const snap = captureFrame(f);
      if (snap) captured.push(snap);
      setShotsTaken(i + 1);
      await triggerFlash();
      await sleep(500);
    }

    setPhotos(captured);
    setStatus('developing your strip...');
    setEjecting(true);
    await sleep(1400);
    setEjecting(false);

    // render to canvas
    const canvas = outputCanvasRef.current;
    if (canvas && captured.length) {
      await renderStripToCanvas(canvas, LAYOUTS[curLayout], captured, watermark, wmPos);
    }
    setStripReady(true);
    setStatus("here's your strip! 🎞️");
    setBusy(false);
  };

  const rerenderStrip = useCallback(async (layout, wm, pos) => {
    if (!photos.length) return;
    const canvas = outputCanvasRef.current;
    if (canvas) await renderStripToCanvas(canvas, LAYOUTS[layout], photos, wm, pos);
  }, [photos]);

  const handleLayoutChange = async (i) => {
    setCurLayout(i);
    if (onLayoutChange) onLayoutChange(i);
    await rerenderStrip(i, watermark, wmPos);
  };

  const handleWmChange = async (val) => {
    setWatermark(val);
    if (stripReady) await rerenderStrip(curLayout, val, wmPos);
  };

  const handleWmPos = async (pos) => {
    setWmPos(pos);
    if (stripReady) await rerenderStrip(curLayout, watermark, pos);
  };

  const handleUpload = (e) => {
    const files = Array.from(e.target.files).slice(0, 3);
    if (!files.length) return;
    setStripReady(false);
    const reads = files.map(f => new Promise(res => {
      const r = new FileReader();
      r.onload = ev => res(ev.target.result);
      r.readAsDataURL(f);
    }));
    Promise.all(reads).then(async results => {
      setPhotos(results);
      setShotsTaken(results.length);
      setStatus(`${results.length} photo${results.length > 1 ? 's' : ''} uploaded — rendering strip`);
      const canvas = outputCanvasRef.current;
      if (canvas) await renderStripToCanvas(canvas, LAYOUTS[curLayout], results, watermark, wmPos);
      setStripReady(true);
    });
  };

  const newStrip = () => {
    setPhotos([]);
    setShotsTaken(0);
    setStripReady(false);
    setStatus('smile for the camera :)');
  };

  const downloadStrip = () => {
    const canvas = outputCanvasRef.current;
    if (!canvas) return;
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/jpeg', 0.95);
    a.download = 'photo-strip.jpg';
    a.click();
  };

  const skin = SKINS[curSkin];

  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        {/* ── LEFT: camera + controls ── */}
        <div className={styles.leftCol}>
          <h2 className={styles.secHead}>Camera</h2>

          {/* skin selector */}
          <div className={`${styles.chipRow} hide-scrollbar`}>
            {Object.keys(SKINS).map(s => (
              <button
                key={s}
                className={`${styles.chip} ${curSkin === s ? styles.chipActive : ''}`}
                onClick={() => setCurSkin(s)}
              >{s.charAt(0).toUpperCase() + s.slice(1)}</button>
            ))}
          </div>

          {/* viewfinder */}
          <div className={styles.vfOuter} style={{ borderColor: skin.border }}>
            <video
              ref={videoRef}
              autoPlay playsInline muted
              className={styles.video}
              style={{ filter: curFilter || 'none', display: cameraReady ? 'block' : 'none' }}
            />
            {!cameraReady && (
              <div className={styles.vfPh}>
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <rect x="2" y="10" width="36" height="26" rx="4" stroke="#888" strokeWidth="2"/>
                  <circle cx="20" cy="23" r="7" stroke="#888" strokeWidth="2"/>
                  <path d="M13 10V7a3 3 0 013-3h8a3 3 0 013 3v3" stroke="#888" strokeWidth="2"/>
                </svg>
                <span>{cameraError || 'allow camera to begin'}</span>
              </div>
            )}
            {flash && <div className={styles.flash} />}
            {countdown !== null && (
              <div className={styles.countdown}>{countdown}</div>
            )}
            {/* corner ticks */}
            {['tl','tr','bl','br'].map(c => (
              <div key={c} className={`${styles.tick} ${styles[c]}`} style={{ borderColor: skin.tick }} />
            ))}
            <div className={styles.brandTag} style={{ background: skin.tagBg, color: skin.tagCol, borderColor: skin.border }}>
              {skin.tag}
            </div>
          </div>

          {/* mode */}
          <div>
            <h3 className={styles.subHead}>Options</h3>
            <div className={styles.togRow}>
              <button className={styles.tog} onClick={() => {}}>Color</button>
              <button className={styles.tog} onClick={() => {}}>B&W</button>
            </div>
          </div>

          {/* filters */}
          <div>
            <h3 className={styles.subHead}>Filters</h3>
            <div className={styles.filterGrid}>
              {FILTERS.map(f => (
                <button
                  key={f.id}
                  className={`${styles.filterOpt} ${curFilter === f.css ? styles.filterActive : ''}`}
                  onClick={() => setCurFilter(f.css)}
                >
                  <div className={styles.filterDot} style={{ background: f.preview }} />
                  {f.name}
                </button>
              ))}
            </div>
          </div>

          {/* upload */}
          <div>
            <h3 className={styles.subHead}>Upload Photos Instead</h3>
            <label className={styles.uploadZone}>
              <input type="file" accept="image/*" multiple onChange={handleUpload} style={{ display: 'none' }} />
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M16 4v16M10 10l6-6 6 6" stroke="var(--navy)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4 22v4a2 2 0 002 2h20a2 2 0 002-2v-4" stroke="var(--navy)" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <p>Tap to upload up to 3 photos<br /><span>JPG, PNG, WEBP</span></p>
            </label>
          </div>

          {/* watermark */}
          <div>
            <h3 className={styles.subHead}>Your Watermark</h3>
            <div className={styles.wmWrap}>
              <div className={styles.wmInputRow}>
                <input
                  type="text"
                  maxLength={32}
                  placeholder="Enter your name or handle…"
                  value={watermark}
                  onChange={e => handleWmChange(e.target.value)}
                  className={styles.wmInput}
                />
                <button className={styles.wmClear} onClick={() => handleWmChange('')}>Clear</button>
              </div>
              <div className={styles.wmPosRow}>
                <span className={styles.wmPosLabel}>Position:</span>
                {['bottom-right','bottom-left','bottom-center','diagonal'].map(p => (
                  <button
                    key={p}
                    className={`${styles.wmPos} ${wmPos === p ? styles.wmPosActive : ''}`}
                    onClick={() => handleWmPos(p)}
                  >
                    {p.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </button>
                ))}
              </div>
              <div className={styles.wmNote}>
                💡 Your watermark + <strong>{CREDIT}</strong> are auto-printed on every strip at low opacity
              </div>
            </div>
          </div>

          {/* shot counter */}
          <div className={styles.shotCounter}>
            {Array.from({ length: MAX_SHOTS }, (_, i) => (
              <div key={i} className={`${styles.dot} ${i < shotsTaken ? styles.dotTaken : ''}`} />
            ))}
            <span className={styles.shotsLabel}>
              {MAX_SHOTS - shotsTaken > 0 ? `${MAX_SHOTS - shotsTaken} pose${MAX_SHOTS - shotsTaken > 1 ? 's' : ''} remaining` : 'Strip complete!'}
            </span>
          </div>

          <button className={styles.shootBtn} onClick={startSession} disabled={busy}>
            [ Shoot ] →
          </button>
          <p className={styles.statusTxt}>{status}</p>

          {/* slot */}
          <div className={styles.slotBar}>
            <div className={styles.slotBox}>
              {ejecting && <div className={styles.ejectAnim}>📷</div>}
            </div>
            <span className={styles.slotTxt}>← your strip prints here after shooting</span>
          </div>
        </div>

        {/* ── RIGHT: strip output ── */}
        <div className={styles.rightCol}>
          <h2 className={styles.secHead}>Your Strip</h2>

          {/* quick layout row */}
          <div>
            <h3 className={styles.subHead}>Quick Layout</h3>
            <div className={`${styles.layoutRow} hide-scrollbar`}>
              {LAYOUTS.slice(0, 6).map((l, i) => (
                <button
                  key={l.id}
                  className={`${styles.layoutChip} ${curLayout === i ? styles.layoutChipActive : ''}`}
                  onClick={() => handleLayoutChange(i)}
                >
                  {l.name}
                </button>
              ))}
              <button className={styles.layoutChip} onClick={() => navigate('/layouts')}>
                More →
              </button>
            </div>
          </div>

          <StripOutput
            canvasRef={outputCanvasRef}
            stripReady={stripReady}
          />

          {stripReady && (
            <div className={styles.actionRow}>
              <button className={`${styles.act} ${styles.actPrimary}`} onClick={() => setShowShare(true)}>Share ↗</button>
              <button className={styles.act} onClick={downloadStrip}>Download ↓</button>
              <button className={styles.act} onClick={() => navigate('/layouts')}>Change Layout</button>
            </div>
          )}
          {stripReady && (
            <button className={styles.newStripBtn} onClick={newStrip}>
              📸 Take a new strip of 3 →
            </button>
          )}
        </div>
      </div>

      {showShare && (
        <ShareModal
          canvasRef={outputCanvasRef}
          onClose={() => setShowShare(false)}
          onDownload={downloadStrip}
        />
      )}
    </div>
  );
}
