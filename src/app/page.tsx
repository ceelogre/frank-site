'use client';

import { useState } from 'react';
import styles from "./page.module.css";
import BookingModal from './components/BookingModal';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState('');

  const handleBookNow = (experienceName: string) => {
    setSelectedExperience(experienceName);
    setIsModalOpen(true);
  };

  return (
    <div className={styles.container}>
      <BookingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        experienceName={selectedExperience}
      />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Discover the Heart of Africa
          </h1>
          <p className={styles.heroSubtitle}>
            Embark on unforgettable adventures in Rwanda, from mountain gorillas to vibrant culture
          </p>
          <div className={styles.heroButtons}>
            <button className={styles.primaryButton} onClick={() => handleBookNow('')}>
              Book Experiences
            </button>
          </div>
        </div>
        <div className={styles.heroGradient}></div>
      </section>

      {/* Featured Experiences */}
      <section className={styles.experiences} id="experiences">
        <div className={styles.sectionHeader}>
          <h2>Featured Experiences</h2>
          <p>Choose from our curated selection of authentic Rwandan adventures</p>
        </div>
        <div className={styles.experiencesGrid}>
          <div className={styles.experienceCard}>
            <div className={`${styles.cardImage} ${styles.gorillaImage}`}>
              <span className={styles.cardBadge}>Popular</span>
            </div>
            <div className={styles.cardContent}>
              <h3>Mountain Gorilla Trekking</h3>
              <p className={styles.cardDescription}>
                Encounter majestic mountain gorillas in their natural habitat at Volcanoes National Park
              </p>
              <div className={styles.cardDetails}>
                <span>Duration: 1 day</span>
                <span>Difficulty: Moderate</span>
              </div>
              <div className={styles.cardFooter}>
                <span className={styles.price}>$1,500</span>
                <button className={styles.cardButton} onClick={() => handleBookNow('Mountain Gorilla Trekking')}>Book Now</button>
              </div>
            </div>
          </div>

          <div className={styles.experienceCard}>
            <div className={`${styles.cardImage} ${styles.canopy}`} >
              <span className={styles.cardBadge}>New</span>
            </div>
            <div className={styles.cardContent}>
              <h3>Nyungwe Forest Canopy Walk</h3>
              <p className={styles.cardDescription}>
                Walk among the treetops and spot chimpanzees, monkeys, and rare bird species
              </p>
              <div className={styles.cardDetails}>
                <span>Duration: 4 hours</span>
                <span>Difficulty: Easy</span>
              </div>
              <div className={styles.cardFooter}>
                <span className={styles.price}>$80</span>
                <button className={styles.cardButton} onClick={() => handleBookNow('Nyungwe Forest Canopy Walk')}>Book Now</button>
              </div>
            </div>
          </div>

          <div className={styles.experienceCard}>
            <div className={`${styles.cardImage} ${styles.akagera}`} >
              <span className={styles.cardBadge}>Featured</span>
            </div>
            <div className={styles.cardContent}>
              <h3>Akagera Safari Experience</h3>
              <p className={styles.cardDescription}>
                Witness the Big Five and diverse wildlife in Rwanda's premier national park
              </p>
              <div className={styles.cardDetails}>
                <span>Duration: 2 days</span>
                <span>Difficulty: Easy</span>
              </div>
              <div className={styles.cardFooter}>
                <span className={styles.price}>$450</span>
                <button className={styles.cardButton} onClick={() => handleBookNow('Akagera Safari Experience')}>Book Now</button>
              </div>
            </div>
          </div>

          <div className={styles.experienceCard}>
            <div className={`${styles.cardImage} ${styles.food }`}>
              <span className={styles.cardBadge}>Cultural</span>
            </div>
            <div className={styles.cardContent}>
              <h3>Traditional Village Tour</h3>
              <p className={styles.cardDescription}>
                Immerse yourself in Rwandan culture with traditional dance, crafts, and storytelling
              </p>
              <div className={styles.cardDetails}>
                <span>Duration: Half day</span>
                <span>Difficulty: Easy</span>
              </div>
              <div className={styles.cardFooter}>
                <span className={styles.price}>$60</span>
                <button className={styles.cardButton} onClick={() => handleBookNow('Traditional Village Tour')}>Book Now</button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Testimonials Section */}
      <section className={styles.testimonials}>
        <div className={styles.sectionHeader}>
          <h2>What Our Travelers Say</h2>
          <p>Don't just take our word, here from our past clients</p>
        </div>
        <div className={styles.testimonialsGrid}>
          <div className={styles.testimonial}>
            <div className={styles.testimonialHeader}>
              <div className={styles.authorAvatar}>
                <div className={styles.avatarPlaceholder} style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>SJ</div>
              </div>
              <div className={styles.rating}>⭐⭐⭐⭐⭐</div>
            </div>
            <div className={styles.quote}>"</div>
            <p className={styles.testimonialText}>
              The gorilla trekking experience was absolutely incredible! Our guide was knowledgeable and passionate about conservation. It was a life-changing experience.
            </p>
            <div className={styles.testimonialAuthor}>
              <div className={styles.authorInfo}>
                <h4>Sarah Johnson</h4>
                <p>United States</p>
              </div>
            </div>
          </div>

          <div className={styles.testimonial}>
            <div className={styles.testimonialHeader}>
              <div className={styles.authorAvatar}>
                <div className={styles.avatarPlaceholder} style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>MC</div>
              </div>
              <div className={styles.rating}>⭐⭐⭐⭐⭐</div>
            </div>
            <div className={styles.quote}>"</div>
            <p className={styles.testimonialText}>
              Frank exceeded all expectations. The Akagera safari was phenomenal, and we saw all the Big Five. The team is professional and truly cares about sustainable tourism.
            </p>
            <div className={styles.testimonialAuthor}>
              <div className={styles.authorInfo}>
                <h4>Michael Chen</h4>
                <p>Australia</p>
              </div>
            </div>
          </div>

          <div className={styles.testimonial}>
            <div className={styles.testimonialHeader}>
              <div className={styles.authorAvatar}>
                <div className={styles.avatarPlaceholder} style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>EW</div>
              </div>
              <div className={styles.rating}>⭐⭐⭐⭐⭐</div>
            </div>
            <div className={styles.quote}>"</div>
            <p className={styles.testimonialText}>
              The Nyungwe canopy walk was breathtaking! The entire trip was well-organized, and our local guide shared fascinating insights about Rwanda's culture and wildlife.
            </p>
            <div className={styles.testimonialAuthor}>
              <div className={styles.authorInfo}>
                <h4>Emma Williams</h4>
                <p>United Kingdom</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={styles.whyUs}>
        <div className={styles.sectionHeader}>
          <h2>Why choose Frank Tour Guide</h2>
          <p>Experience Rwanda with confidence and care</p>
        </div>
        <div className={styles.features}>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>🌍</div>
            <h3>Authentic Experiences</h3>
            <p>Curated adventures that showcase the real Rwanda</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>💚</div>
            <h3>Conservation Focus</h3>
            <p>Your visit supports wildlife and community conservation</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>⭐</div>
            <h3>5-Star Rated</h3>
            <p>Over 1,000 travelers rate us 5 stars</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2>Ready to Start Your Adventure?</h2>
          <p>Book your Rwanda experience today and create memories that will last a lifetime</p>
          <button className={styles.ctaButton} onClick={() => handleBookNow('')}>Get Started Now</button>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h4>Frank Tour Guide</h4>
            <p>Your gateway to discovering Rwanda's natural beauty, wildlife, and rich culture.</p>
          </div>
          <div className={styles.footerSection}>
            <h4>Quick Links</h4>
            <a href="#experiences">Experiences</a>
            <a href="#about">About Us</a>
            <a href="#contact">Contact</a>
          </div>
          <div className={styles.footerSection}>
            <h4>Contact</h4>
            <p>info@rwandaexplorers.com</p>
            <p>+250 788 123 456</p>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>&copy; 2025 Frank Tour Guide. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
