const express = require("express");
const cors = require("cors");
const { v4: uuid } = require("uuid");
const { faker } = require("@faker-js/faker");
require("dotenv").config();

const app = express();

/* ================= MIDDLEWARE ================= */

// CORS configuration
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  process.env.CORS_ORIGIN
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

app.use(express.json());

// Request Logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Latency Simulation (600ms)
app.use((req, res, next) => {
  setTimeout(() => next(), 600);
});

const PORT = process.env.PORT || 5000;


/* ================= MOCK DATA GENERATION ================= */

// Seed for consistency (optional, set a number to get same data every time)
// faker.seed(123);

const statuses = ["active", "pending", "suspended"];
const vendors = [];
const orders = [];
const activities = [];
const notes = [];

function randomDate() {
  const start = new Date();
  start.setFullYear(start.getFullYear() - 2);
  const end = new Date();
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  );
}

// Generate 120 Vendors
for (let i = 0; i < 120; i++) {
  const vendorId = uuid();
  const totalOrders = faker.number.int({ min: 0, max: 1000 });
  const totalRevenue = faker.number.int({ min: 1000, max: 200000 });

  const vendor = {
    id: vendorId,
    businessName: faker.company.name(),
    email: faker.internet.email(),
    phone: faker.phone.number(),
    address: faker.location.streetAddress(),
    rating: Number((Math.random() * 4 + 1).toFixed(1)),
    status: faker.helpers.arrayElement(statuses),
    totalOrders,
    totalRevenue,
    avgDeliveryTime: faker.number.int({ min: 1, max: 7 }),
    createdAt: randomDate(),
  };

  vendors.push(vendor);

  /* ---------- Create Orders for Vendor ---------- */
  const orderCount = faker.number.int({ min: 10, max: 30 });
  for (let j = 0; j < orderCount; j++) {
    orders.push({
      id: uuid(),
      vendorId,
      amount: faker.number.int({ min: 100, max: 5000 }),
      status: faker.helpers.arrayElement(["completed", "cancelled", "processing"]),
      deliveryStatus: faker.helpers.arrayElement(["delivered", "in-transit", "pending"]),
      date: randomDate(),
    });
  }

  /* ---------- Create Activities for Vendor ---------- */
  const activityCount = faker.number.int({ min: 3, max: 6 });
  for (let k = 0; k < activityCount; k++) {
    activities.push({
      id: uuid(),
      vendorId,
      message: faker.helpers.arrayElement([
        "Vendor profile updated",
        "Order completed",
        "Payment received",
        "Status changed",
        "New product added",
      ]),
      date: randomDate(),
    });
  }
}

/* ================= ROUTES ================= */

// 1. Get all vendors
app.get("/vendors", (req, res) => {
  res.json(vendors);
});

// 2. Get vendor by ID
app.get("/vendors/:id", (req, res) => {
  const vendor = vendors.find(v => v.id === req.params.id);
  if (!vendor) return res.status(404).json({ error: "Vendor not found" });
  res.json(vendor);
});

// 3. Update vendor status
app.patch("/vendors/:id/status", (req, res) => {
  const { status } = req.body;
  const vendor = vendors.find(v => v.id === req.params.id);

  if (!vendor) return res.status(404).json({ error: "Vendor not found" });

  if (!statuses.includes(status)) {
    return res.status(400).json({ error: "Invalid status value" });
  }

  vendor.status = status;
  res.json({ success: true, vendor });
});

// 4. Get vendor orders
app.get("/vendors/:id/orders", (req, res) => {
  const vendorOrders = orders.filter(o => o.vendorId === req.params.id);
  res.json(vendorOrders);
});

// 5. Get vendor activities
app.get("/vendors/:id/activities", (req, res) => {
  const vendorActivities = activities.filter(a => a.vendorId === req.params.id);
  res.json(vendorActivities);
});

// 6. Add note
app.post("/vendors/:id/notes", (req, res) => {
  const { message } = req.body;

  if (!message || typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: "Message is required" });
  }

  // Verify vendor exists first (optional but good practice)
  const vendorExists = vendors.some(v => v.id === req.params.id);
  if (!vendorExists) return res.status(404).json({ error: "Vendor not found" });

  const note = {
    id: uuid(),
    vendorId: req.params.id,
    message: message.trim(),
    date: new Date(),
  };

  notes.push(note);
  res.json(note);
});

// 7. Get notes
app.get("/vendors/:id/notes", (req, res) => {
  const vendorNotes = notes.filter(n => n.vendorId === req.params.id);
  res.json(vendorNotes);
});

// 8. Delete vendor
app.delete("/vendors/:id", (req, res) => {
  const vendorIndex = vendors.findIndex(v => v.id === req.params.id);
  if (vendorIndex === -1) return res.status(404).json({ error: "Vendor not found" });

  // Cleanup related data (orders, activities, notes) if needed
  // For mock server, we might skip this or do it if we want thoroughness
  // orders = orders.filter(o => o.vendorId !== req.params.id); // const assignment error if not changed to let
  // For now, just removing the vendor is fine for the UI

  vendors.splice(vendorIndex, 1);
  res.json({ success: true });
});

/* ================= ERROR HANDLING ================= */

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: "Endpoint not found" });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal Server Error" });
});

/* ================= START SERVER ================= */

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Allowed Origins: ${allowedOrigins.join(", ")}`);
});
