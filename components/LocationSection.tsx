'use client';

import styles from './LocationSection.module.css';

export default function LocationSection() {
  return (
    <section className={styles.locationSection}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.heading}>Visit Our Store</h2>
          <p className={styles.subheading}>
            Experience our premium collection of ethnic groom wear in person
          </p>

          <div className={styles.locationDetails}>
            <div className={styles.detailItem}>
              <span className={styles.icon}>📍</span>
              <div>
                <h3>Our Location</h3>
                <p>Grand Bazaar, Phulnakhara, Cuttack, Odisha</p>
              </div>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.icon}>🕐</span>
              <div>
                <h3>Opening Hours</h3>
                <p>10:00 AM - 7:00 PM (Daily)</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.mapContainer}>
          <iframe
            width="100%"
            height="400"
            style={{ borderRadius: '8px', border: 'none' }}
            loading="lazy"
            allowFullScreen
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3740.147254934529!2d85.88569067397037!3d20.376817509853463!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a190b88548ecd5b%3A0x6af70bc4211ab4db!2sGrand%20Bazaar!5e0!3m2!1sen!2sin!4v1771246400095!5m2!1sen!2sin"
          />
        </div>
      </div>
    </section>
  );
}