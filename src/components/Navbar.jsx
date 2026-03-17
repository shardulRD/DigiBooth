import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './Navbar.module.css';

export default function Navbar({ onEnterBooth }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleEnter = () => {
    setOpen(false);
    if (onEnterBooth) onEnterBooth();
    else navigate('/shoot');
  };

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>PhotoBooth</Link>

      <div className={`${styles.links} ${open ? styles.open : ''}`}>
        <span onClick={handleEnter}>Shoot</span>
        <Link to="/layouts" onClick={() => setOpen(false)}>Strip Layouts</Link>
        <Link to="/about" onClick={() => setOpen(false)}>About</Link>
        <Link to="/faq" onClick={() => setOpen(false)}>FAQ</Link>
        <Link to="/privacy" onClick={() => setOpen(false)}>Privacy</Link>
        <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
      </div>

      <button
        className={styles.hamburger}
        onClick={() => setOpen(o => !o)}
        aria-label="Toggle menu"
      >
        <span className={open ? styles.open1 : ''} />
        <span className={open ? styles.open2 : ''} />
        <span className={open ? styles.open3 : ''} />
      </button>
    </nav>
  );
}
