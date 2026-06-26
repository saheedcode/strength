import styles from "./Footer.module.css";

export default function NewsletterSection() {
  return (
    <section className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.content}>
          <h2 className={styles.title}>
            Signup for fitness discount
            <br />
            deals & promotions.
          </h2>

          <p className={styles.description}>
            Now's the moment to recommit and re-establish your routines. Give
            yourself a head start in the coming month with our top-tier Fitness
            Equipments are crafted to boost your vitality, clarity, and overall
            performance.
          </p>

          <form className={styles.form}>
            <input
              type="email"
              placeholder="Enter your Email"
              className={styles.input}
            />

            <button type="submit" className={styles.button}>
              Sign me up
              <span className={styles.arrow}>→</span>
            </button>
          </form>
        </div>
      </div>

      <footer className={styles.footer}>
        <div className={styles.topLinks}>
          <a href="#">Shop</a>
          <a href="#">Contact Us</a>
          <a href="#">FAQ's</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div>

        <div className={styles.bottom}>
          <p>2025 EmeraFit 360 | All rights reserved.</p>

          <div className={styles.bottomLinks}>
            <a href="#">About Us</a>
            <span>|</span>
            <a href="#">Emera Health ↗</a>
            <span>|</span>
            <a href="#">IG ↗</a>
          </div>
        </div>
      </footer>
    </section>
  );
}