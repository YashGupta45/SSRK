'use client';

import styles from './ContactSection.module.css';

export default function ContactSection() {
  return (
    <section className={styles.contactSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.heading}>Get In Touch</h2>
          <p className={styles.subheading}>
            Have questions? We'd love to hear from you. Contact us today!
          </p>
        </div>

        <div className={styles.contactGrid}>
          <div className={styles.contactCard}>
            <div className={styles.cardIcon}>
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </div>
            <h3 className={styles.cardTitle}>Phone</h3>
            <p className={styles.cardText}>+91 9437122623</p>
            <p className={styles.cardSubtext}>Available 10 AM - 7 PM</p>
          </div>

          <div className={styles.contactCard}>
            <div className={styles.cardIcon}>
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </svg>
            </div>
            <h3 className={styles.cardTitle}>Email</h3>
            <p className={styles.cardText}>ssrkctc@gmail.com</p>
          </div>

          <div className={styles.contactCard}>
            <div className={styles.cardIcon}>
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
            <h3 className={styles.cardTitle}>Address</h3>
            <p className={styles.cardText}>Grand Bazaar, Phulnakhara, Cuttack, Odisha</p>
            <p className={styles.cardSubtext}>Visit our store today</p>
          </div>
        </div>
      </div>
    </section>
  );
}
