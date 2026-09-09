const jwt = require("jsonwebtoken");

// Verify JWT Token
exports.verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "No token provided",
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token",
        });
    }
};

// Verify specific user type
exports.verifyUserType = (userType) => {
    return (req, res, next) => {
        if (req.user.userType !== userType) {
            return res.status(403).json({
                success: false,
                message: `Access denied. This resource is for ${userType}s only.`,
            });
        }
        next();
    };
};

// Verify Admin or SuperAdmin
exports.verifyAdmin = (req, res, next) => {
    if (
        req.user.userType !== "admin" &&
        req.user.userType !== "superadmin"
    ) {
        return res.status(403).json({
            success: false,
            message: "Access denied. Admin access required.",
        });
    }
    next();
};
