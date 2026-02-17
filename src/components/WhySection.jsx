export default function WhySection() {
  const points = [
    {
      title: "Real-Time Slot Engine",
      desc: "Our advanced real-time slot engine ensures that users always see accurate and live stadium availability without any delays. Powered by intelligent booking logic, it prevents double bookings, updates instantly, and provides a smooth, reliable experience that users can trust every time they make a reservation."
    },
    {
      title: "Secure & Lightning-Fast Booking",
      desc: "We provide a fully optimized and secure booking experience with fast loading speeds and seamless checkout flow. From selecting a slot to completing the reservation, every step is designed to be smooth, responsive, and safe, ensuring users can book their game within seconds without friction."
    },
    {
      title: "Modern & Scalable Infrastructure",
      desc: "Built with modern frontend technologies and scalable architecture, our platform is designed to handle thousands of users efficiently. The clean code structure, optimized performance, and future-ready design make it reliable, maintainable, and ready for real-world production environments."
    }
  ];

  return (
    <section className="why">
      <h2>Why Choose Sportsquad?</h2>
      <div className="why-grid">
        {points.map((p, i) => (
          <div key={i} className="why-card">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
