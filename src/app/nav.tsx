import styles from "./nav.module.css";

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <div className={styles.navContent}>
        <div className={styles.logo}>Rwanda Explorers</div>
        <div className={styles.navLinks}>
          <a href="#experiences">Experiences</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <button className={styles.bookButton}>Book Now</button>
        </div>
      </div>
    </nav>
  );
}


