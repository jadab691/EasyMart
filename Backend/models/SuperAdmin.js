const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const SuperAdminSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: [true, "Please provide a first name"],
            trim: true,
        },
        lastName: {
            type: String,
            required: [true, "Please provide a last name"],
            trim: true,
        },
        email: {
            type: String,
            required: [true, "Please provide an email"],
            unique: true,
            lowercase: true,
            match: [
                /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                "Please provide a valid email",
            ],
        },
        password: {
            type: String,
            required: [true, "Please provide a password"],
            minlength: 6,
            select: false,
        },
        phone: {
            type: String,
            trim: true,
        },
        role: {
            type: String,
            enum: ["SUPER_ADMIN", "SYSTEM_ADMIN"],
            default: "SUPER_ADMIN",
        },
        permissions: {
            type: [String],
            default: [
                "manage_all_admins",
                "manage_users",
                "manage_sellers",
                "view_analytics",
                "system_settings",
            ],
        },
        profileImage: {
            type: String,
            default: null,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        createdAt: {
            type: Date,
            default: Date.now,
        },
        updatedAt: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    }
);

// Virtual for full name
SuperAdminSchema.virtual("name").get(function () {
    return `${this.firstName || ""} ${this.lastName || ""}`.trim();
});

// Hash password before saving
SuperAdminSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return;
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare password
SuperAdminSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("SuperAdmin", SuperAdminSchema);
