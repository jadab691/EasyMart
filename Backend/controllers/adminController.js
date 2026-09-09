const Admin = require("../models/Admin");
const generateToken = require("../utils/tokenGenerator");

// Register Admin
exports.adminSignup = async (req, res, next) => {
    try {
        const { firstName, lastName, name, email, password, phone, department, adminCode } = req.body;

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

        // Validate admin code if required
        const validCodes = [process.env.ADMIN_SECURITY_CODE || "ADMIN2026", "ADMIN123", "EASYMART_ADMIN"];
        if (adminCode && !validCodes.includes(adminCode.trim())) {
            return res.status(400).json({
                success: false,
                message: "Invalid admin authorization code",
            });
        }

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({ email: email.toLowerCase() });
        if (existingAdmin) {
            return res.status(400).json({
                success: false,
                message: "Email already registered",
            });
        }

        // Create new admin
        const admin = await Admin.create({
            firstName: first,
            lastName: last,
            email: email.toLowerCase(),
            password,
            phone: phone || "",
            department: department || "Other",
        });

        // Generate token
        const token = generateToken(admin._id, "admin");
        const fullName = `${admin.firstName} ${admin.lastName}`.trim();

        res.status(201).json({
            success: true,
            message: "Admin registered successfully",
            token,
            user: {
                id: admin._id,
                name: fullName,
                firstName: admin.firstName,
                lastName: admin.lastName,
                email: admin.email,
                phone: admin.phone,
                department: admin.department,
                permissions: admin.permissions,
                role: "admin",
            },
            admin: {
                id: admin._id,
                name: fullName,
                firstName: admin.firstName,
                lastName: admin.lastName,
                email: admin.email,
                department: admin.department,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Login Admin
exports.adminLogin = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Validate email and password
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password",
            });
        }

        // Check for admin
        const admin = await Admin.findOne({ email: email.toLowerCase() }).select("+password");
        if (!admin) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Check password
        const isPasswordMatched = await admin.matchPassword(password);
        if (!isPasswordMatched) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Check if admin is active
        if (!admin.isActive) {
            return res.status(403).json({
                success: false,
                message: "Account is deactivated",
            });
        }

        // Generate token
        const token = generateToken(admin._id, "admin");
        const fullName = `${admin.firstName} ${admin.lastName}`.trim();

        res.status(200).json({
            success: true,
            message: "Logged in successfully",
            token,
            user: {
                id: admin._id,
                name: fullName,
                firstName: admin.firstName,
                lastName: admin.lastName,
                email: admin.email,
                phone: admin.phone,
                department: admin.department,
                permissions: admin.permissions,
                role: "admin",
            },
            admin: {
                id: admin._id,
                name: fullName,
                firstName: admin.firstName,
                lastName: admin.lastName,
                email: admin.email,
                department: admin.department,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get Admin Profile
exports.getAdminProfile = async (req, res, next) => {
    try {
        const admin = await Admin.findById(req.user.id);
        if (!admin) {
            return res.status(404).json({
                success: false,
                message: "Admin not found",
            });
        }

        const fullName = `${admin.firstName} ${admin.lastName}`.trim();

        res.status(200).json({
            success: true,
            admin,
            user: {
                id: admin._id,
                name: fullName,
                firstName: admin.firstName,
                lastName: admin.lastName,
                email: admin.email,
                phone: admin.phone,
                department: admin.department,
                permissions: admin.permissions,
                profileImage: admin.profileImage,
                role: "admin",
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Update Admin Profile
exports.updateAdminProfile = async (req, res, next) => {
    try {
        const { firstName, lastName, phone, department, profileImage } = req.body;

        const updateData = {};
        if (firstName) updateData.firstName = firstName;
        if (lastName) updateData.lastName = lastName;
        if (phone) updateData.phone = phone;
        if (department) updateData.department = department;
        if (profileImage) updateData.profileImage = profileImage;

        const admin = await Admin.findByIdAndUpdate(
            req.user.id,
            updateData,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            admin,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Change Admin Password
exports.changeAdminPassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Please provide current and new password",
            });
        }

        const admin = await Admin.findById(req.user.id).select("+password");
        const isPasswordMatched = await admin.matchPassword(currentPassword);

        if (!isPasswordMatched) {
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect",
            });
        }

        admin.password = newPassword;
        await admin.save();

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
