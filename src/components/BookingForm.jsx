import { useState } from "react";
export default function BookingForm() {
  const [formData, setFormData] = useState({ name: "", sport: "", date: "" });
  const today = new Date().toISOString().split("T")[0];
  const submitHandler = async (e) => {
    e.preventDefault();
    const { name, sport, date } = formData;
    if (!name || !sport || !date) {
      alert("Complete all fields");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const result = await res.json();
      if (res.ok) {
        alert("Booking Confirmed");
        setFormData({ name: "", sport: "", date: "" });
      } else {
        alert(result.message);
      }
    } catch {
      alert("Server error. Make sure backend is running.");
    }
  };
  return (
    <section id="booking" className="booking">
      <div className="booking-panel">
        <h2>Secure Your Slot</h2>
        <form onSubmit={submitHandler}>
          <input
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <select
            value={formData.sport}
            onChange={(e) => setFormData({ ...formData, sport: e.target.value })}
          >
            <option value="">Select Sport</option>
            <option>Football</option>
            <option>Cricket</option>
            <option>Badminton</option>
          </select>
          <input
            type="date"
            min={today}
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
          <button type="submit">Confirm Booking</button>
        </form>
      </div>
    </section>
  );
}
