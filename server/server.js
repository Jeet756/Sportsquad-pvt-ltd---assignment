import express from "express";
import fs from "fs";
import path from "path";
import cors from "cors";
import { fileURLToPath } from "url";

// __dirname fix for ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const filePath = path.join(__dirname, "bookings.json");

// Ensure bookings.json exists
if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, JSON.stringify([]));
}
app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

app.post("/api/bookings", (req, res) => {
  const { name, sport, date } = req.body;

  if (!name || !sport || !date) {
    return res.status(400).json({ message: "All fields required" });
  }

  const newBooking = {
    id: Date.now(),
    name,
    sport,
    date
  };

  const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  data.push(newBooking);

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  res.status(201).json({
    message: "Booking stored successfully",
    booking: newBooking
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
