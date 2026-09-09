const express = require("express");
const router = express.Router();
const {
    sellerSignup,
    sellerLogin,
    getSellerProfile,
    updateSellerProfile,
    changeSellerPassword,
} = require("../controllers/sellerController");
const { verifyToken, verifyUserType } = require("../middleware/auth");

// Public routes
router.post("/signup", sellerSignup);
router.post("/login", sellerLogin);

// Protected routes
router.get("/profile", verifyToken, verifyUserType("seller"), getSellerProfile);
router.put("/profile", verifyToken, verifyUserType("seller"), updateSellerProfile);
router.put("/change-password", verifyToken, verifyUserType("seller"), changeSellerPassword);

module.exports = router;
