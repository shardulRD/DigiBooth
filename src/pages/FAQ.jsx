import { useState } from 'react';
import InfoPage from '../components/InfoPage';
import s from '../styles/info.module.css';

const FAQS = [
  {
    q: 'Does this app store my photos anywhere?',
    a: 'No. All photos are processed entirely in your browser using the HTML5 Canvas API. Nothing is ever uploaded to a server, stored in a database, or sent anywhere outside your device. When you close the tab, everything is gone.',
  },
  {
    q: 'Why does it ask for camera permission?',
    a: 'Camera access is required to take live photos inside the booth. The permission is only used during your active session and is never recorded, stored, or shared with anyone.',
  },
  {
    q: 'Can I use this on my phone?',
    a: 'Yes! The app is fully responsive and works on iOS Safari, Android Chrome, tablets, and desktop browsers. On mobile it uses your front-facing camera by default.',
  },
  {
    q: 'Can I take more than one strip in a session?',
    a: 'Absolutely! After your 3-pose strip is generated, tap "Take a new strip" to start a fresh session. You can take as many strips as you like without reloading the page.',
  },
  {
    q: 'How do I upload my own photos instead of using the camera?',
    a: 'Scroll to the "Upload Photos Instead" section on the Shoot page and tap the upload area. You can upload up to 3 images at once (JPG, PNG, or WEBP). They will be composed into a strip automatically.',
  },
  {
    q: 'What filters are available?',
    a: 'There are 12 filters: None, B&W, Sepia, Vivid, Soft, Cool, Warm, Neon, Gritty, Matte, Rosy, and Sunny. Select any filter before shooting — it applies live to the camera preview and is baked into your strip.',
  },
  {
    q: 'What strip layouts can I choose from?',
    a: 'There are 12 layouts: Classic, Checker, Retro Pink, Dark Glam, Gingham, Pastel Blue, Cow Print, Y2K Gold, Groovy, Film, Navy, and Minimal. You can switch layouts even after shooting.',
  },
  {
    q: 'Can I change the layout after I have taken photos?',
    a: 'Yes! After your strip is generated, tap "Change Layout" or "More →" in the quick layout row. Your captured photos will be re-rendered instantly into the new frame.',
  },
  {
    q: 'How do I add a watermark with my name?',
    a: 'On the Shoot page, find the "Your Watermark" section. Type your name or handle in the input box, then choose a position (Bottom Right, Bottom Left, Bottom Center, or Diagonal tiled). It will appear at low opacity on every strip you generate.',
  },
  {
    q: 'How do I share my strip?',
    a: 'After shooting, tap the "Share ↗" button. On supported devices (mainly mobile) you can share directly to any app via the native share sheet. You can also copy the image to your clipboard, or download it as a JPEG.',
  },
  {
    q: 'Is this open source?',
    a: 'Yes! This is a personal project by Shardul Deshmukh built with React. You can find the source code on GitHub at github.com/shardulRD.',
  },
  {
    q: 'Why does @shardulRD appear on my strip?',
    a: 'A very faint credit watermark is automatically added to every strip at low opacity — similar to how printed photo strips from real booths have branding. You can also add your own name on top of it.',
  },
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`${s.faqItem} ${open ? s.faqOpen : ''}`}>
      <button className={s.faqQ} onClick={() => setOpen(o => !o)}>
        {q}
        <svg className={s.faqArrow} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </button>
      <div className={s.faqA}>{a}</div>
    </div>
  );
}

export default function FAQ() {
  return (
    <InfoPage title="FAQ">
      <p className={s.p}>Everything you need to know about the PhotoBooth app.</p>
      {FAQS.map((item, i) => <FaqItem key={i} {...item} />)}
    </InfoPage>
  );
}
