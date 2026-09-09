const Customer = require("../models/Customer");
const generateToken = require("../utils/tokenGenerator");
const ErrorHandler = require("../utils/errorHandler");

// Register Customer
exports.customerSignup = async (req, res, next) => {
    try {
        const { firstName, lastName, name, email, password, phone } = req.body;

        let first = firstName;
        let last = lastName;

        if ((!first || !last) && name) {
            const parts = name.trim().split(/\s+/);
            first = first || parts[0];
            last = last || (parts.slice(1).join(" ") || parts[0]);
        }

        // Validate required fields
        if (!first || !last || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide first name, last name (or full name), email and password",
            });
        }

        // Check if customer already exists
        const existingCustomer = await Customer.findOne({ email: email.toLowerCase() });
        if (existingCustomer) {
            return res.status(400).json({
                success: false,
                message: "Email already registered",
            });
        }

        // Create new customer
        const customer = await Customer.create({
            firstName: first,
            lastName: last,
            email: email.toLowerCase(),
            password,
            phone: phone || "",
        });

        // Generate token
        const token = generateToken(customer._id, "customer");
        const fullName = `${customer.firstName} ${customer.lastName}`.trim();

        res.status(201).json({
            success: true,
            message: "Customer registered successfully",
            token,
            user: {
                id: customer._id,
                name: fullName,
                firstName: customer.firstName,
                lastName: customer.lastName,
                email: customer.email,
                phone: customer.phone,
                role: "customer",
            },
            customer: {
                id: customer._id,
                name: fullName,
                firstName: customer.firstName,
                lastName: customer.lastName,
                email: customer.email,
                phone: customer.phone,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Login Customer
exports.customerLogin = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Validate email and password
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password",
            });
        }

        // Check for customer
        const customer = await Customer.findOne({ email: email.toLowerCase() }).select("+password");
        if (!customer) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Check password
        const isPasswordMatched = await customer.matchPassword(password);
        if (!isPasswordMatched) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Check if customer is active
        if (!customer.isActive) {
            return res.status(403).json({
                success: false,
                message: "Account is deactivated",
            });
        }

        // Generate token
        const token = generateToken(customer._id, "customer");
        const fullName = `${customer.firstName} ${customer.lastName}`.trim();

        res.status(200).json({
            success: true,
            message: "Logged in successfully",
            token,
            user: {
                id: customer._id,
                name: fullName,
                firstName: customer.firstName,
                lastName: customer.lastName,
                email: customer.email,
                phone: customer.phone,
                role: "customer",
            },
            customer: {
                id: customer._id,
                name: fullName,
                firstName: customer.firstName,
                lastName: customer.lastName,
                email: customer.email,
                phone: customer.phone,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get Customer Profile
exports.getCustomerProfile = async (req, res, next) => {
    try {
        const customer = await Customer.findById(req.user.id);
        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found",
            });
        }

        const fullName = `${customer.firstName} ${customer.lastName}`.trim();

        res.status(200).json({
            success: true,
            customer,
            user: {
                id: customer._id,
                name: fullName,
                firstName: customer.firstName,
                lastName: customer.lastName,
                email: customer.email,
                phone: customer.phone,
                address: customer.address,
                profileImage: customer.profileImage,
                role: "customer",
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Update Customer Profile
exports.updateCustomerProfile = async (req, res, next) => {
    try {
        const { firstName, lastName, phone, address, profileImage } = req.body;

        const updateData = {};
        if (firstName) updateData.firstName = firstName;
        if (lastName) updateData.lastName = lastName;
        if (phone) updateData.phone = phone;
        if (address) updateData.address = address;
        if (profileImage) updateData.profileImage = profileImage;

        const customer = await Customer.findByIdAndUpdate(
            req.user.id,
            updateData,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            customer,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Change Customer Password
exports.changeCustomerPassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Please provide current and new password",
            });
        }

        const customer = await Customer.findById(req.user.id).select("+password");
        const isPasswordMatched = await customer.matchPassword(currentPassword);

        if (!isPasswordMatched) {
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect",
            });
        }

        customer.password = newPassword;
        await customer.save();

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
