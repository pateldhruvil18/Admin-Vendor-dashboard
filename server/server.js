const express = require("express");
const cors = require("cors");
const { v4: uuid } = require("uuid");
const { faker } = require("@faker-js/faker");
require("dotenv").config();

const app = express();

// CORS configuration
app.use(cors({
  origin: process.env.CORS_ORIGIN || "http://localhost:5173",
  credentials: true
}));

app.use(express.json());

const PORT = process.env.PORT || 5000;


//   MOCK DATA STORAGE

const statuses = ["active", "pending", "suspended"];
const vendors = [];
const orders = [];
const activities = [];
const notes = [];


//   RANDOM DATE (Last 2 Years)

function randomDate() {
  const start = new Date();
  start.setFullYear(start.getFullYear() - 2);
  const end = new Date();

  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  );
}


//   GENERATE VENDORS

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

  /* ---------- Generate Orders ---------- */
  const orderCount = faker.number.int({ min: 10, max: 30 });

  for (let j = 0; j < orderCount; j++) {
    orders.push({
      id: uuid(),
      vendorId,
      amount: faker.number.int({ min: 100, max: 5000 }),
      status: faker.helpers.arrayElement([
        "completed",
        "cancelled",
        "processing",
      ]),
      deliveryStatus: faker.helpers.arrayElement([
        "delivered",
        "in-transit",
        "pending",
      ]),
      date: randomDate(),
    });
  }

  /* ---------- Generate Activities ---------- */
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

//   LATENCY (600ms)

app.use((req, res, next) => {
  setTimeout(() => next(), 600);
});

//ROUTES

// Get all vendors
app.get("/vendors", (req, res) => {
  res.json(vendors);
});

// Get vendor by ID
app.get("/vendors/:id", (req, res) => {
  const vendor = vendors.find(v => v.id === req.params.id);

  if (!vendor) {
    return res.status(404).json({ error: "Vendor not found" });
  }

  res.json(vendor);
});

// Update vendor status
app.patch("/vendors/:id/status", (req, res) => {
  const { status } = req.body;

  const vendor = vendors.find(v => v.id === req.params.id);

  if (!vendor) {
    return res.status(404).json({ error: "Vendor not found" });
  }

  vendor.status = status;
  res.json({ success: true, vendor });
});

// Get vendor orders
app.get("/vendors/:id/orders", (req, res) => {
  const vendorOrders = orders.filter(
    o => o.vendorId === req.params.id
  );
  res.json(vendorOrders);
});

// Get vendor activities
app.get("/vendors/:id/activities", (req, res) => {
  const vendorActivities = activities.filter(
    a => a.vendorId === req.params.id
  );
  res.json(vendorActivities);
});

// Add note
app.post("/vendors/:id/notes", (req, res) => {
  const { message } = req.body;

  const note = {
    id: uuid(),
    vendorId: req.params.id,
    message,
    date: new Date(),
  };

  notes.push(note);

  res.json(note);
});

// Get notes
app.get("/vendors/:id/notes", (req, res) => {
  const vendorNotes = notes.filter(
    n => n.vendorId === req.params.id
  );
  res.json(vendorNotes);
});

// Delete vendor
app.delete("/vendors/:id", (req, res) => {
  const vendorIndex = vendors.findIndex(v => v.id === req.params.id);

  if (vendorIndex === -1) {
    return res.status(404).json({ error: "Vendor not found" });
  }

  vendors.splice(vendorIndex, 1);
  res.json({ success: true });
});


//   START SERVER

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
