'use client';

import { useState, useRef, useEffect } from 'react';
import styles from './CategoryCard.module.css';

interface CategoryCardProps {
  categoryName: string;
  images: string[];
}

export default function CategoryCard({ categoryName, images }: CategoryCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isHovering || images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 1500);

    return () => clearInterval(interval);
  }, [isHovering, images.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotationY = (x - centerX) / centerX * 8;
    const rotationX = (centerY - y) / centerY * 8;

    setRotation({ x: rotationX, y: rotationY });
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setRotation({ x: 0, y: 0 });
    setCurrentImageIndex(0);
  };

  return (
    <div
      ref={cardRef}
      className={styles.cardWrapper}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <div
        className={styles.card}
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transition: isHovering ? 'none' : 'transform 0.6s cubic-bezier(0.23, 1, 0.320, 1)',
        }}
      >
        <div className={styles.imageContainer}>
          {images.length > 0 ? (
            <>
              <img
                src={images[currentImageIndex]}
                alt={categoryName}
                className={styles.image}
                style={{
                  transition: 'opacity 1.2s ease-in-out',
                }}
              />
              {images.length > 1 && (
                <div className={styles.imageIndicators}>
                  {images.map((_, index) => (
                    <div
                      key={index}
                      className={`${styles.indicator} ${
                        index === currentImageIndex ? styles.active : ''
                      }`}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className={styles.placeholder}>No Image</div>
          )}
        </div>

        <div className={styles.content}>
          <h3 className={styles.categoryName}>{categoryName}</h3>
        </div>
      </div>
    </div>
  );
}
