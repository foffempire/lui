import { useState, useEffect } from "react";
import slide_1 from "../assets/slides/1.jpg";
import slide_2 from "../assets/slides/2.jpg";
import slide_3 from "../assets/slides/3.jpg";
import Button from "./Button";
import { Link } from "react-router-dom";

const Hero = () => {
  const slides = [
    {
      id: 1,
      title: "Love University International",
      subtitle:
        "Welcome to the official website of Love University International, our main purpose is to love, love for one another. God is Love",
      image: slide_1,
      cta: "About us",
      path: "/about",
    },
    {
      id: 2,
      title: "Love University International",
      subtitle:
        "Spreading love all over the world through conferences, crusades, seminars, revivals, etc to help develop church leaders, connect and revive churches and programs.",
      image: slide_2,
      cta: "About us",
      path: "/about",
    },
    {
      id: 3,
      title: "Expressing the love of God",
      subtitle:
        "The main aim of the organization is to express the love of God to one and another. To embrace each other with love for the dissemination of the word of God all over the world.",
      image: slide_3,
      cta: "About us",
      path: "/about",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Auto-advance slides
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  // Parallax effect
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const AnimatedText = ({ children, delay = 0 }) => {
    return (
      <span className="inline-block overflow-hidden">
        <span
          className="inline-block animate-fadeIn"
          style={{ animationDelay: `${delay}ms` }}
        >
          {children}
        </span>
      </span>
    );
  };

  return (
    <div className="relative h-[600px] lg:h-screen overflow-hidden">
      {/* Slides */}
      <div className="relative h-full w-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide
                ? "opacity-100"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <div className="absolute inset-0 bg-black/50 z-10" />

            {/* Background Media */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ transform: `translateY(${scrollY * 0.3}px)` }}
            >
              <div className="absolute top-0 right-0 bg-gray-600 opacity-45 h-full w-full z-10"></div>

              {slide.video ? (
                <video
                  autoPlay
                  loop
                  muted
                  className="w-full h-full object-cover"
                >
                  <source src={slide.video} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={slide.image}
                  alt={slide.title}
                  className={`w-full h-full object-cover ${
                    index === currentSlide ? "animate-zoomIn" : ""
                  }`}
                  style={{ transform: `scale(${1 + scrollY * 0.0005})` }}
                />
              )}
            </div>

            {/* Slide Content */}
            <div className="absolute inset-0 z-20 flex items-center justify-center text-center px-4">
              <div className="max-w-4xl mx-auto text-white">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">
                  {slide.title}
                </h1>
                <p className="text-xl md:text-2xl mb-8 px-12">
                  <AnimatedText delay={slide.title.split(" ").length * 100}>
                    {slide.subtitle}
                  </AnimatedText>
                </p>
                <div
                  className="animate-fadeIn"
                  style={{
                    animationDelay: `${
                      slide.title.split(" ").length * 100 + 200
                    }ms`,
                  }}
                >
                  <Link
                    to={slide.path}
                    className="inline-block bg-transparent  text-white py-3 px-6 rounded transition duration-300 border-2 border-white"
                  >
                    {slide.cta}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-[60%] md:top-1/2 -translate-y-1/2 z-30 bg-white hover:bg-gray-100 text-gray-900 p-1 rounded-full transition duration-300 backdrop-blur-sm cursor-pointer"
        aria-label="Previous slide"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-[60%] md:top-1/2 -translate-y-1/2 z-30 bg-white hover:bg-gray-100 text-gray-900 p-1 rounded-full transition duration-300 backdrop-blur-sm cursor-pointer"
        aria-label="Next slide"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-primary w-6"
                : "bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 animate-bounce">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </div>
  );
};

export default Hero;
