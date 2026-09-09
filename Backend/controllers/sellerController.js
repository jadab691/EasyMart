const Seller = require("../models/Seller");
const generateToken = require("../utils/tokenGenerator");

// Register Seller
exports.sellerSignup = async (req, res, next) => {
    try {
        const {
            firstName,
            lastName,
            name,
            email,
            password,
            phone,
            storeName,
            storeDescription,
            storeAddress,
            businessRegistration,
            gstNumber,
            bankDetails,
        } = req.body;

        let first = firstName;
        let last = lastName;

        if ((!first || !last) && name) {
            const parts = name.trim().split(/\s+/);
            first = first || parts[0];
            last = last || (parts.slice(1).join(" ") || parts[0]);
        }

        // Validate required fields
        if (!first || !last || !email || !password || !phone || !storeName) {
            return res.status(400).json({
                success: false,
                message: "Please provide first name, last name (or full name), email, password, phone, and store name",
            });
        }

        // Check if seller already exists
        const existingSeller = await Seller.findOne({ email: email.toLowerCase() });
        if (existingSeller) {
            return res.status(400).json({
                success: false,
                message: "Email already registered",
            });
        }

        // Check if store name already exists
        const existingStore = await Seller.findOne({ storeName: storeName.trim() });
        if (existingStore) {
            return res.status(400).json({
                success: false,
                message: "Store name already taken",
            });
        }

        // Create new seller
        const seller = await Seller.create({
            firstName: first,
            lastName: last,
            email: email.toLowerCase(),
            password,
            phone,
            storeName: storeName.trim(),
            storeDescription: storeDescription || "",
            storeAddress: storeAddress || {},
            businessRegistration: businessRegistration || "",
            gstNumber: gstNumber || "",
            bankDetails: bankDetails || {},
        });

        // Generate token
        const token = generateToken(seller._id, "seller");
        const fullName = `${seller.firstName} ${seller.lastName}`.trim();

        res.status(201).json({
            success: true,
            message: "Seller registered successfully",
            token,
            user: {
                id: seller._id,
                name: fullName,
                firstName: seller.firstName,
                lastName: seller.lastName,
                email: seller.email,
                phone: seller.phone,
                storeName: seller.storeName,
                role: "seller",
                isVerified: seller.isVerified,
            },
            seller: {
                id: seller._id,
                name: fullName,
                firstName: seller.firstName,
                lastName: seller.lastName,
                email: seller.email,
                phone: seller.phone,
                storeName: seller.storeName,
                isVerified: seller.isVerified,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Login Seller
exports.sellerLogin = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Validate email and password
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password",
            });
        }

        // Check for seller
        const seller = await Seller.findOne({ email: email.toLowerCase() }).select("+password");
        if (!seller) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Check password
        const isPasswordMatched = await seller.matchPassword(password);
        if (!isPasswordMatched) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Check if seller is active
        if (!seller.isActive) {
            return res.status(403).json({
                success: false,
                message: "Account is deactivated",
            });
        }

        // Generate token
        const token = generateToken(seller._id, "seller");
        const fullName = `${seller.firstName} ${seller.lastName}`.trim();

        res.status(200).json({
            success: true,
            message: "Logged in successfully",
            token,
            user: {
                id: seller._id,
                name: fullName,
                firstName: seller.firstName,
                lastName: seller.lastName,
                email: seller.email,
                phone: seller.phone,
                storeName: seller.storeName,
                role: "seller",
                isVerified: seller.isVerified,
            },
            seller: {
                id: seller._id,
                name: fullName,
                firstName: seller.firstName,
                lastName: seller.lastName,
                email: seller.email,
                phone: seller.phone,
                storeName: seller.storeName,
                isVerified: seller.isVerified,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get Seller Profile
exports.getSellerProfile = async (req, res, next) => {
    try {
        const seller = await Seller.findById(req.user.id);
        if (!seller) {
            return res.status(404).json({
                success: false,
                message: "Seller not found",
            });
        }

        const fullName = `${seller.firstName} ${seller.lastName}`.trim();

        res.status(200).json({
            success: true,
            seller,
            user: {
                id: seller._id,
                name: fullName,
                firstName: seller.firstName,
                lastName: seller.lastName,
                email: seller.email,
                phone: seller.phone,
                storeName: seller.storeName,
                storeDescription: seller.storeDescription,
                storeAddress: seller.storeAddress,
                profileImage: seller.profileImage,
                storeImage: seller.storeImage,
                isVerified: seller.isVerified,
                rating: seller.rating,
                totalProducts: seller.totalProducts,
                totalOrders: seller.totalOrders,
                role: "seller",
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Update Seller Profile
exports.updateSellerProfile = async (req, res, next) => {
    try {
        const {
            firstName,
            lastName,
            phone,
            storeDescription,
            storeAddress,
            bankDetails,
            profileImage,
            storeImage,
        } = req.body;

        const updateData = {};
        if (firstName) updateData.firstName = firstName;
        if (lastName) updateData.lastName = lastName;
        if (phone) updateData.phone = phone;
        if (storeDescription) updateData.storeDescription = storeDescription;
        if (storeAddress) updateData.storeAddress = storeAddress;
        if (bankDetails) updateData.bankDetails = bankDetails;
        if (profileImage) updateData.profileImage = profileImage;
        if (storeImage) updateData.storeImage = storeImage;

        const seller = await Seller.findByIdAndUpdate(
            req.user.id,
            updateData,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            seller,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Change Seller Password
exports.changeSellerPassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Please provide current and new password",
            });
        }

        const seller = await Seller.findById(req.user.id).select("+password");
        const isPasswordMatched = await seller.matchPassword(currentPassword);

        if (!isPasswordMatched) {
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect",
            });
        }

        seller.password = newPassword;
        await seller.save();

        res.status(200).json({
            success: true,
            message: "Password changed successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
