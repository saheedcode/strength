

"use client";

import { useEffect, useState } from "react";
import styles from "./Hero.module.css";

const slides = [
  {
    id: 1,
    image: "/Hero11.png",
    title: "Push to the Limits",
    button: "SHOP FITNESS",
  },
  {
    id: 2,
    image: "/Card2.jpg",
    title: "Train With Purpose",
    button: "SHOP FITNESS",
  },
  {
    id: 3,
    image: "/Card3.jpg",
    title: "Unlock Your Potential",
    button: "SHOP FITNESS",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className={styles.hero}>
      {/* Heading */}
      <h1 className={styles.heading}>Sink Into Strength.</h1>

      {/* Carousel */}
      <div className={styles.slider}>
        <div
          className={styles.sliderTrack}
          style={{
            transform: `translateX(-${current * 100}%)`,
          }}
        >
          {slides.map((slide) => (
            <div
              key={slide.id}
              className={styles.slide}
              style={{
                backgroundImage: `url(${slide.image})`,
              }}
            >
              <div className={styles.overlay}>
                <h2>{slide.title}</h2>

                <button className={styles.button}>
                  {slide.button}
                  <span>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className={styles.dots}>
        {slides.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${
              current === index ? styles.active : ""
            }`}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>

      {/* Content Card */}
      <div className={styles.infoCard}>
        <h2>
          We believe that comfort isn't luxury, it's
          essential. Our philosophy is simple.
        </h2>

        <p>
          Now's the moment to reconnect and dress exactly
          how you feel. We pursue a head start in the
          coming months with our top-tier fitness
          equipment crafted to boost your daily clarity
          and overall performance.
        </p>

        <div className={styles.arrow}>↓</div>
      </div>
    </section>
  );
}