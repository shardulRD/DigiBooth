import InfoPage from '../components/InfoPage';
import s from '../styles/info.module.css';

export default function Privacy() {
  return (
    <InfoPage title="Privacy Policy">
      <p className={s.p}><strong>Last updated:</strong> 2025 · <strong>Project:</strong> PhotoBooth by shardulRD</p>

      <h2 className={s.h3}>1. Overview</h2>
      <p className={s.p}>
        This PhotoBooth app is a personal open-source project. Your privacy is important.
        This policy explains clearly what data is and isn't collected.
        <strong> Short version: we collect nothing.</strong>
      </p>

      <h2 className={s.h3}>2. Camera & Photos</h2>
      <p className={s.p}>
        The app requests camera access solely to enable the live photo-taking feature.
        All photos are captured and processed entirely in your browser memory using the
        HTML5 Canvas API. No photo data is ever uploaded, transmitted, or stored on any server.
        Photos exist only in your browser session and disappear when you close or refresh the tab.
      </p>

      <h2 className={s.h3}>3. Uploaded Files</h2>
      <p className={s.p}>
        If you upload images via the upload feature, they are read locally using the
        FileReader API and processed in-browser. No files are sent to any external server.
      </p>

      <h2 className={s.h3}>4. No Tracking or Analytics</h2>
      <p className={s.p}>
        This app does <strong>not</strong> use cookies, tracking pixels, Google Analytics,
        or any third-party analytics or advertising technology. There is no user identification
        or session recording of any kind.
      </p>

      <h2 className={s.h3}>5. Third-Party Services</h2>
      <p className={s.p}>
        The only external resource loaded is Google Fonts for typography (Bebas Neue, DM Sans, Caveat).
        Google's own privacy policy applies to that font request. No other third-party services
        or CDNs are used.
      </p>

      <h2 className={s.h3}>6. Hosting</h2>
      <p className={s.p}>
        This app is hosted on Vercel. Vercel may log standard server access logs (IP address,
        browser type, page URL, timestamp) as part of normal infrastructure operation.
        These logs are controlled by Vercel and are not accessible to this project.
        See <a className={s.a} href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noreferrer">Vercel's Privacy Policy</a>.
      </p>

      <h2 className={s.h3}>7. Data Retention</h2>
      <p className={s.p}>
        Since no data is collected or stored by this project, there is nothing to retain or delete.
      </p>

      <h2 className={s.h3}>8. Children's Privacy</h2>
      <p className={s.p}>
        This app is suitable for all ages. No personal information is collected from any user.
      </p>

      <h2 className={s.h3}>9. Changes to This Policy</h2>
      <p className={s.p}>
        This policy may be updated occasionally. Any changes will be reflected on this page
        with an updated date.
      </p>

      <h2 className={s.h3}>10. Contact</h2>
      <p className={s.p}>
        Questions about this privacy policy? Reach out via{' '}
        <a className={s.a} href="https://github.com/shardulRD" target="_blank" rel="noreferrer">GitHub</a>
        {' '}or{' '}
        <a className={s.a} href="https://www.linkedin.com/in/shardul-deshmukh-394874229/" target="_blank" rel="noreferrer">LinkedIn</a>.
      </p>
    </InfoPage>
  );
}
