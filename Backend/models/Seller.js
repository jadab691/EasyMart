const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const SellerSchema = new mongoose.Schema(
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
            required: [true, "Please provide a phone number"],
            trim: true,
        },
        storeName: {
            type: String,
            required: [true, "Please provide a store name"],
            trim: true,
        },
        storeDescription: {
            type: String,
            trim: true,
        },
        storeAddress: {
            street: String,
            city: String,
            state: String,
            zipCode: String,
            country: String,
        },
        businessRegistration: {
            type: String,
            trim: true,
        },
        gstNumber: {
            type: String,
            trim: true,
        },
        bankDetails: {
            accountHolder: String,
            accountNumber: String,
            bankName: String,
            ifscCode: String,
        },
        profileImage: {
            type: String,
            default: null,
        },
        storeImage: {
            type: String,
            default: null,
        },
        isVerified: {
            type: Boolean,
            default: false,
        },
        verificationDate: {
            type: Date,
            default: null,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        rating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
        },
        totalProducts: {
            type: Number,
            default: 0,
        },
        totalOrders: {
            type: Number,
            default: 0,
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
SellerSchema.virtual("name").get(function () {
    return `${this.firstName || ""} ${this.lastName || ""}`.trim();
});

// Hash password before saving
SellerSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return;
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare password
SellerSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("Seller", SellerSchema);
