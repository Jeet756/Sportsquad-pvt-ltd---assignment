import { useState, useEffect } from "react";

export default function Testimonials() {

  const reviews = [
    {
      name: "Aman Verma",
      role: "Football Player",
      text: "Smoothest stadium booking experience I've ever used."
    },
    {
      name: "Riya Sharma",
      role: "Badminton Enthusiast",
      text: "Clean interface and super fast confirmation."
    },
    {
      name: "Karan Singh",
      role: "Cricket Captain",
      text: "Feels like a premium sports tech platform."
    }
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="testimonials">
      <h2 className="testimonial-title">Trusted By Athletes</h2>

      <div className="testimonial-wrapper">

        <div className="glow-bg"></div>

        <div className="testimonial-card">
          <p className="quote">“{reviews[index].text}”</p>

          <div className="user-info">
            <div className="avatar">
              {reviews[index].name.charAt(0)}
            </div>
            <div>
              <h4>{reviews[index].name}</h4>
              <span>{reviews[index].role}</span>
            </div>
          </div>
        </div>

      </div>

      <div className="dots">
        {reviews.map((_, i) => (
          <span
            key={i}
            className={index === i ? "dot active-dot" : "dot"}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}
