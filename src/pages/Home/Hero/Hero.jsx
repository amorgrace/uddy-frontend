import React, { useState, useEffect } from 'react';
import './Hero.css';
import BGIMG from '/BGIMG.jpg';
import BGIMG3 from '/BGIMG3.jpg';
import BGIMG2 from '/BGIMG2.jpg';
import BGIMG4 from '/BGIMG4.jpg';
import BGIMG5 from '/BGIMG5.jpg';

const slides = [
  {
    image: BGIMG3,
    align: 'left',
    title: <> <span className="highlight">New</span> Explore Bliss Collection 2025 – Your Journey to Timeless Elegance Starts Here</>,
    tagline: 'Redefining elegance with every piece',
    font: 'default'
  },

  {
    image: BGIMG4,
    align: 'left',
    title: <>Elevate Your <span className="highlight">Wardrobe</span> – From Power Dressing to Weekend Chic, We’ve Got You Covered</>,
    tagline: 'Luxury designs for every occasion',
    font: 'default'
  },
  {
    image: BGIMG5,
    align: 'left',
    title: <>Step into <span className="highlight">Class</span> – Defines Confidence with Every Step</>,
    tagline: 'From casual to formal, we’ve got you covered',
    font: 'modern'
  },
  {
    image: BGIMG,
    align: 'center',
    title: <>The <span className="highlight">Exclusive</span> Collection – Crafted for Those Who Desire More Than Just Fashion</>,
    tagline: 'Unmatched style, unbeatable quality',
    font: 'default'
  }
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = slides[current];

  return (
    <div className="background-img">
      {slides.map((slide, index) => (
        <img
          key={index}
          src={slide.image}
          alt={`Slide ${index + 1}`}
          className={`slider-img ${index === current ? 'active' : 'inactive'}`}
        />
      ))}
      <div
        className={`hero-content ${
          currentSlide.align === 'center'
            ? 'align-center'
            : currentSlide.align === 'right'
            ? 'align-right'
            : ''
        } ${currentSlide.font === 'modern' ? 'modern-font' : ''}`}
      >
        <h1>{currentSlide.title}</h1>
        <p className="tagline">{currentSlide.tagline}</p>
        <button className="cta-button">Shop Now</button>
      </div>
      <ul className="animated-polygons">
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
      </ul>
    </div>
  );
};

export default Hero;
