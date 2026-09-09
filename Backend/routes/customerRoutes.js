const express = require("express");
const router = express.Router();
const {
    customerSignup,
    customerLogin,
    getCustomerProfile,
    updateCustomerProfile,
    changeCustomerPassword,
} = require("../controllers/customerController");
const { verifyToken, verifyUserType } = require("../middleware/auth");

// Public routes
router.post("/signup", customerSignup);
router.post("/login", customerLogin);

// Protected routes
router.get("/profile", verifyToken, verifyUserType("customer"), getCustomerProfile);
router.put("/profile", verifyToken, verifyUserType("customer"), updateCustomerProfile);
router.put("/change-password", verifyToken, verifyUserType("customer"), changeCustomerPassword);

module.exports = router;
