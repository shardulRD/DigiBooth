import styles from './InfoPage.module.css';

export default function InfoPage({ title, children }) {
  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <h1 className={styles.title}>{title}</h1>
        {children}
      </div>
    </div>
  );
}
