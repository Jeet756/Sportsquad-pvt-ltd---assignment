export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h2>Sportsquad</h2>
          <p>Next-generation stadium booking platform built for speed, scale & experience.</p>
        </div>

        <div>
          <h4>Platform</h4>
          <ul>
            <li><a href="#features">Features</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#booking">Booking</a></li>
            <li><a href="#support">Support</a></li>
          </ul>
        </div>

        <div>
          <h4>Sports</h4>
          <ul>
            <li><a href="#">Football</a></li>
            <li><a href="#">Cricket</a></li>
            <li><a href="#">Badminton</a></li>
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul>
            <li><a href="mailto:support@sportsquad.com">support@sportsquad.com</a></li>
            <li><a href="tel:+91xxxxxxxxxx">+91 xxxxxxxxxx</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        © {new Date().getFullYear()} Sportsquad. All rights reserved.
      </div>
    </footer>
  );
}
