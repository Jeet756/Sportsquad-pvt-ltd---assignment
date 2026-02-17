import { useEffect } from "react";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import BookingForm from "./components/BookingForm";
import WhySection from "./components/WhySection";
import Testimonials from "./components/Testimonials";
import "./styles.css";
import SparkDivider from "./components/SparkDivider";

export default function App() {

  useEffect(() => {
    const glow = document.createElement("div");
    glow.className = "cursor-glow";
    document.body.appendChild(glow);

    window.addEventListener("mousemove", (e) => {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    });
  }, []);

  return (
    <>
      <Navbar />
      <Hero />

      <SparkDivider />

      <Features />

      <SparkDivider />

      <WhySection />

      <SparkDivider />

      <Testimonials />

      <SparkDivider />

      <BookingForm />

      <Footer />
    </>
  );
}





