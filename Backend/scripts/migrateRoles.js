// One-time migration: old role "user" -> "employee"; give everyone a status.
require("dotenv").config();
const mongoose = require("mongoose");

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const users = mongoose.connection.collection("users"); // raw collection: bypasses the new enum

  const roles = await users.updateMany({ role: "user" }, { $set: { role: "employee" } });
  const status = await users.updateMany({ status: { $exists: false } }, { $set: { status: "active" } });

  console.log(`roles migrated: ${roles.modifiedCount}, status added: ${status.modifiedCount}`);
  await mongoose.disconnect();
})();
