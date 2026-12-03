const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true, trim: true },
    email:    { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true, select: false },
    refreshToken: { type: String, select: false },

    // What kind of account this is
    role: {
        type: String,
        enum: ["owner", "manager", "employee"],
        default: "employee"
    },

    // Whether the account may be used (never delete people; deactivate them)
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    },

    // Team link: the manager this employee reports to (null for owner/managers)
    managerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null,
        index: true   // "my team" queries search by this field
    }
}, { timestamps: true });

// Case-insensitive uniqueness for usernames
userSchema.index({ username: 1 }, { unique: true, name: "username_ci", collation: { locale: "en", strength: 2 } });

module.exports = mongoose.model("User", userSchema);
