const express = require("express");
const router = express.Router();
const {
    adminSignup,
    adminLogin,
    getAdminProfile,
    updateAdminProfile,
    changeAdminPassword,
} = require("../controllers/adminController");
const { verifyToken, verifyUserType } = require("../middleware/auth");

// Public routes
router.post("/signup", adminSignup);
router.post("/login", adminLogin);

// Protected routes
router.get("/profile", verifyToken, verifyUserType("admin"), getAdminProfile);
router.put("/profile", verifyToken, verifyUserType("admin"), updateAdminProfile);
router.put("/change-password", verifyToken, verifyUserType("admin"), changeAdminPassword);

module.exports = router;
