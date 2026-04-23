import { useState, useEffect } from "react";
import testimonios from "./data";
import Testimonial from "./components/Testimonial";
import Controls from "./components/Controls";
import "./styles.css";

export default function App() {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % testimonios.length);
  };

  const prev = () => {
    setIndex((prev) =>
      prev === 0 ? testimonios.length - 1 : prev - 1
    );
  };

  const random = () => {
    let rand = Math.floor(Math.random() * testimonios.length);
    if (rand === index) {
      rand = (rand + 1) % testimonios.length;
    }
    setIndex(rand);
  };

  // AUTOPLAY
  useEffect(() => {
    const interval = setInterval(() => {
      next();
    }, 5000);

    return () => clearInterval(interval);
  }, [index]);

  return (
    <div className="app">
      <h1>Testimonios</h1>

      <Testimonial item={testimonios[index]} />

      <Controls
        onPrev={prev}
        onNext={next}
        onRandom={random}
      />

      <p className="counter">
        {index + 1} / {testimonios.length}
      </p>
    </div>
  );
}