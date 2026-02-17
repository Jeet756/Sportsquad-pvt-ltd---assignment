import { useEffect, useState } from "react";

export default function Hero() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const target = 240;

    const timer = setInterval(() => {
      current += 4;
      setCount(current);
      if (current >= target) clearInterval(timer);
    }, 30);

    return () => clearInterval(timer);
  }, []);

  const scrollToBooking = () => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <div>
          <h1>Elite Stadium Booking Experience</h1>
          <p>Next-generation sports venue management platform.</p>
        </div>

        <div className="stats">
          <div className="stat-box">
            <h2>{count}+</h2>
            <p>Bookings Today</p>
          </div>
          <div className="stat-box">
            <h2>98%</h2>
            <p>User Satisfaction</p>
          </div>
        </div>

        <button onClick={scrollToBooking}>Explore Booking</button>
      </div>
    </section>
  );
}
