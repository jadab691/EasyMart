const SuperAdmin = require("../models/SuperAdmin");
const generateToken = require("../utils/tokenGenerator");

// Register Super Admin
exports.superAdminSignup = async (req, res, next) => {
    try {
        const { firstName, lastName, name, email, password, phone, role, masterKey } = req.body;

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

        // Validate master key if provided
        const validKeys = [process.env.SUPER_ADMIN_MASTER_KEY || "MASTER2026", "SUPERADMIN123", "EASYMART_SUPERADMIN"];
        if (masterKey && !validKeys.includes(masterKey.trim())) {
            return res.status(400).json({
                success: false,
                message: "Invalid super admin master key",
            });
        }

        // Check if super admin already exists
        const existingSuperAdmin = await SuperAdmin.findOne({ email: email.toLowerCase() });
        if (existingSuperAdmin) {
            return res.status(400).json({
                success: false,
                message: "Email already registered",
            });
        }

        // Create new super admin
        const superAdmin = await SuperAdmin.create({
            firstName: first,
            lastName: last,
            email: email.toLowerCase(),
            password,
            phone: phone || "",
            role: role || "SUPER_ADMIN",
        });

        // Generate token
        const token = generateToken(superAdmin._id, "superadmin");
        const fullName = `${superAdmin.firstName} ${superAdmin.lastName}`.trim();

        res.status(201).json({
            success: true,
            message: "Super Admin registered successfully",
            token,
            user: {
                id: superAdmin._id,
                name: fullName,
                firstName: superAdmin.firstName,
                lastName: superAdmin.lastName,
                email: superAdmin.email,
                phone: superAdmin.phone,
                role: superAdmin.role,
                permissions: superAdmin.permissions,
                isSuperAdmin: true,
            },
            superAdmin: {
                id: superAdmin._id,
                name: fullName,
                firstName: superAdmin.firstName,
                lastName: superAdmin.lastName,
                email: superAdmin.email,
                role: superAdmin.role,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Login Super Admin
exports.superAdminLogin = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Validate email and password
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password",
            });
        }

        // Check for super admin
        const superAdmin = await SuperAdmin.findOne({ email: email.toLowerCase() }).select("+password");
        if (!superAdmin) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Check password
        const isPasswordMatched = await superAdmin.matchPassword(password);
        if (!isPasswordMatched) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Check if super admin is active
        if (!superAdmin.isActive) {
            return res.status(403).json({
                success: false,
                message: "Account is deactivated",
            });
        }

        // Generate token
        const token = generateToken(superAdmin._id, "superadmin");
        const fullName = `${superAdmin.firstName} ${superAdmin.lastName}`.trim();

        res.status(200).json({
            success: true,
            message: "Logged in successfully",
            token,
            user: {
                id: superAdmin._id,
                name: fullName,
                firstName: superAdmin.firstName,
                lastName: superAdmin.lastName,
                email: superAdmin.email,
                phone: superAdmin.phone,
                role: superAdmin.role,
                permissions: superAdmin.permissions,
                isSuperAdmin: true,
            },
            superAdmin: {
                id: superAdmin._id,
                name: fullName,
                firstName: superAdmin.firstName,
                lastName: superAdmin.lastName,
                email: superAdmin.email,
                role: superAdmin.role,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get Super Admin Profile
exports.getSuperAdminProfile = async (req, res, next) => {
    try {
        const superAdmin = await SuperAdmin.findById(req.user.id);
        if (!superAdmin) {
            return res.status(404).json({
                success: false,
                message: "Super Admin not found",
            });
        }

        const fullName = `${superAdmin.firstName} ${superAdmin.lastName}`.trim();

        res.status(200).json({
            success: true,
            superAdmin,
            user: {
                id: superAdmin._id,
                name: fullName,
                firstName: superAdmin.firstName,
                lastName: superAdmin.lastName,
                email: superAdmin.email,
                phone: superAdmin.phone,
                role: superAdmin.role,
                permissions: superAdmin.permissions,
                profileImage: superAdmin.profileImage,
                isSuperAdmin: true,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Update Super Admin Profile
exports.updateSuperAdminProfile = async (req, res, next) => {
    try {
        const { firstName, lastName, phone, role, profileImage } = req.body;

        const updateData = {};
        if (firstName) updateData.firstName = firstName;
        if (lastName) updateData.lastName = lastName;
        if (phone) updateData.phone = phone;
        if (role) updateData.role = role;
        if (profileImage) updateData.profileImage = profileImage;

        const superAdmin = await SuperAdmin.findByIdAndUpdate(
            req.user.id,
            updateData,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            superAdmin,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Change Super Admin Password
exports.changeSuperAdminPassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                success: false,
                message: "Please provide current and new password",
            });
        }

        const superAdmin = await SuperAdmin.findById(req.user.id).select("+password");
        const isPasswordMatched = await superAdmin.matchPassword(currentPassword);

        if (!isPasswordMatched) {
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect",
            });
        }

        superAdmin.password = newPassword;
        await superAdmin.save();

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
