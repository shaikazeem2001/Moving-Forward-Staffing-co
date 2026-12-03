// One-time bootstrap: creates the first owner if none exists.
// Usage: OWNER_USERNAME=azeem OWNER_EMAIL=you@x.io OWNER_PASSWORD='long-password' node scripts/seedOwner.js
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("../models/user.models");

(async () => {
  const { OWNER_USERNAME, OWNER_EMAIL, OWNER_PASSWORD, MONGO_URI } = process.env;

  if (!OWNER_USERNAME || !OWNER_EMAIL || !OWNER_PASSWORD) {
    console.error("Set OWNER_USERNAME, OWNER_EMAIL and OWNER_PASSWORD.");
    process.exit(1);
  }
  if (OWNER_PASSWORD.length < 12) {
    console.error("OWNER_PASSWORD must be at least 12 characters.");
    process.exit(1);
  }

  await mongoose.connect(MONGO_URI);

  // Idempotent: running it twice must not create a second owner
  const existing = await User.findOne({ role: "owner" });
  if (existing) {
    console.log(`An owner already exists (${existing.email}). Nothing to do.`);
  } else {
    await User.create({
      username: OWNER_USERNAME,
      email: OWNER_EMAIL,
      password: await bcrypt.hash(OWNER_PASSWORD, 12),
      role: "owner",
      status: "active"
    });
    console.log(`Owner created: ${OWNER_EMAIL}`);
  }

  await mongoose.disconnect();
})().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
