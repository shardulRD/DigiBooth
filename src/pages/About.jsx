import InfoPage from '../components/InfoPage';
import s from '../styles/info.module.css';

export default function About() {
  return (
    <InfoPage title="About">
      <p className={s.p}>
        PhotoBooth is a free, open-source in-browser photo booth — no account, no backend, no ads.
        Just open the page, click Enter Booth, and start snapping.
      </p>

      <h2 className={s.h3}>Inspiration</h2>
      <p className={s.p}>
        This project was inspired by real-world vintage photo booths — the kind tucked into malls,
        arcades, and train stations. Those chunky silver machines with checkerboard floors and round stools,
        where you'd squeeze in with a friend and get a strip of tiny photos back in minutes.
      </p>
      <p className={s.p}>
        The aesthetic pulls from y2k cameras, retro gingham patterns, film strips, cassette tapes,
        disco balls, and the warmth of physical photography — translated into a web experience that
        anyone can open instantly on any device.
      </p>

      <h2 className={s.h3}>How It's Built</h2>
      <p className={s.p}>Built as a full-stack React app with zero backend — everything runs in the browser.</p>
      <ul className={s.ul}>
        <li className={s.li}><strong>React 18</strong> with React Router v6 for page navigation</li>
        <li className={s.li}><strong>CSS Modules</strong> for scoped, collision-free styling</li>
        <li className={s.li}><strong>WebRTC getUserMedia API</strong> for live camera access</li>
        <li className={s.li}><strong>HTML5 Canvas API</strong> for photo capture, filter rendering, and strip composition</li>
        <li className={s.li}><strong>Web Share API</strong> for native device sharing on mobile</li>
        <li className={s.li}><strong>Deployed on Vercel</strong> with automatic GitHub CI/CD</li>
      </ul>

      <h2 className={s.h3}>Features</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '8px 0 16px' }}>
        {[
          'Live camera feed','3-pose shooting sessions','12 photo filters',
          'Upload your own photos','12 strip layouts','6 camera skins',
          'Custom watermark','@shardulRD credit','Web Share API',
          'Download as JPEG','Copy to clipboard','Fully responsive',
          'No sign-up needed','No data collected','Open source',
        ].map(f => <span key={f} className={s.tag}>{f}</span>)}
      </div>

      <h2 className={s.h3}>Creator</h2>
      <p className={s.p}>
        Made by <strong>Shardul Deshmukh</strong> — a developer who loves turning creative ideas
        into useful, beautiful web experiences.
      </p>
      <p className={s.p}>
        <a className={s.a} href="https://github.com/shardulRD" target="_blank" rel="noreferrer">github.com/shardulRD</a>
        {' · '}
        <a className={s.a} href="https://www.linkedin.com/in/shardul-deshmukh-394874229/" target="_blank" rel="noreferrer">LinkedIn</a>
      </p>
    </InfoPage>
  );
}
