export default function Features() {
  const sportsList = [
    { name: "Football", img: "/assets/football.jpg" },
    { name: "Cricket", img: "/assets/cricket.jpg" },
    { name: "Badminton", img: "/assets/badminton.jpg" }
  ];

  const handleTilt = (e, el) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = (x / rect.width - 0.5) * 20;
    const rotateX = -(y / rect.height - 0.5) * 20;
    el.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
  };

  const resetTilt = (el) => {
    el.style.transform = "rotateY(0deg) rotateX(0deg)";
  };

  return (
    <section className="features">
      {sportsList.map((item, index) => (
        <div
          key={index}
          className="sport-card"
          style={{ transition: "transform 0.1s" }}
          onMouseMove={(e) => handleTilt(e, e.currentTarget)}
          onMouseLeave={(e) => resetTilt(e.currentTarget)}
        >
          <img src={item.img} alt={item.name} />
          <div className="card-overlay">
            <h3>{item.name}</h3>
          </div>
        </div>
      ))}
    </section>
  );
}
