const express = require("express");
const router = express.Router();
const {
    superAdminSignup,
    superAdminLogin,
    getSuperAdminProfile,
    updateSuperAdminProfile,
    changeSuperAdminPassword,
} = require("../controllers/superAdminController");
const { verifyToken, verifyUserType } = require("../middleware/auth");

// Public routes
router.post("/signup", superAdminSignup);
router.post("/login", superAdminLogin);

// Protected routes
router.get("/profile", verifyToken, verifyUserType("superadmin"), getSuperAdminProfile);
router.put("/profile", verifyToken, verifyUserType("superadmin"), updateSuperAdminProfile);
router.put("/change-password", verifyToken, verifyUserType("superadmin"), changeSuperAdminPassword);

module.exports = router;
