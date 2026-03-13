'use client';

import CategoryCard from '@/components/CategoryCard';
import LocationSection from '@/components/LocationSection';
import ContactSection from '@/components/ContactSection';
import styles from './page.module.css';

interface Category {
  name: string;
  images: string[];
}

const categories: Category[] = [
  {
    name: 'Sherwani',
    images: [
      '/images/sherwani-1.jpg',
      '/images/sherwani-2.jpg',
      '/images/sherwani-3.jpg',
    ],
  },
  {
    name: 'Suit',
    images: [
      '/images/achkan-1.jpeg',
      '/images/achkan-2.jpeg',
      '/images/achkan-3.jpeg',
    ],
  },
  {
    name: 'Bandhgala Suit / Jodhpuri Suit',
    images: [
      '/images/jodhpuri-1.jpg',
      '/images/jodhpuri-2.jpg',
      '/images/jodhpuri-3.jpg',
    ],
  },
  {
    name: 'Modi/Nehru Jacket',
    images: [
      '/images/nehru-1.jpeg',
      '/images/nehru-2.jpeg',
      '/images/nehru-3.jpeg',
    ],
  },
  {
    name: 'Indo-Western Sherwani',
    images: [
      '/images/indo-1.jpg',
      '/images/indo-2.jpg',
      '/images/indo-3.jpg',
    ],
  },
  {
    name: 'Kurta/Shirt',
    images: [
      '/images/kurta-1.jpeg',
      '/images/kurta-2.jpeg',
      '/images/kurta-3.jpeg',
    ],
  },
  {
    name: 'Talvar',
    images: [
      '/images/tulvar-1.jpg',
      '/images/tulvar-2.jpeg',
      '/images/tulvar-3.jpg',
    ],
  },
  {
    name: 'Safa (Turban)',
    images: [
      '/images/safa-1.jpg',
      '/images/safa-2.jpg',
      '/images/safa-3.jpg',
    ],
  },
  {
    name: 'Stole/Dupatta',
    images: [
      '/images/shawl-1.jpeg',
      '/images/shawl-2.jpeg',
      '/images/shawl-3.jpeg',
    ],
  },
  {
    name: 'Mojaris/Juttis',
    images: [
      '/images/jutti-1.jpeg',
      '/images/jutti-2.jpeg',
      '/images/jutti-3.jpeg',
    ],
  },
  {
    name: 'Mala (Neckpiece)',
    images: [
      '/images/neck-1.jpg',
      '/images/neck-2.jpg',
      '/images/neck-3.jpg',
    ],
  },
  {
    name: 'Kamarbandh',
    images: [
      '/images/kamar-1.jpg',
      '/images/kamar-2.jpg',
      '/images/kamar-3.jpg',
    ],
  },
];

export default function Page() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.shopName}>Shyam Sunder Ratan Kumar</h1>
          <p className={styles.tagline}>All groom ethnic wear under one roof</p>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.categoriesSection}>
          <h2 className={styles.sectionTitle}>Our Collections</h2>
          <p className={styles.sectionSubtitle}>
            Explore our exquisite range of traditional and contemporary ethnic wear
          </p>
          <div className={styles.categoriesGrid}>
            {categories.map((category) => (
              <CategoryCard
                key={category.name}
                categoryName={category.name}
                images={category.images}
              />
            ))}
          </div>
        </section>

        <LocationSection />
        <ContactSection />
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p>&copy; Shyam Sunder Ratan Kumar. All rights reserved.</p>
          <div className={styles.socialLinks}>
            <a href="#" className={styles.socialIcon}>f</a>
            <a href="#" className={styles.socialIcon}>i</a>
            <a href="#" className={styles.socialIcon}>w</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
