import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goToBooking = () => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "active" : ""}`}>
      <div className="nav-container">
        <h2 className="logo">Sports<span>quad</span></h2>

        <div className={`nav-links ${isOpen ? "open" : ""}`}>
          <a href="#features">Sports</a>
          <a href="#why">Why Us</a>
          <a href="#testimonials">Reviews</a>
          <button onClick={goToBooking}>Book Now</button>
        </div>

        <div className="menu-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
      </div>
    </nav>
  );
}
