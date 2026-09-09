const mongoose = require("mongoose");
require("dotenv").config({ path: __dirname + "/../.env" });

const Customer = require("../models/Customer");
const Seller = require("../models/Seller");
const Admin = require("../models/Admin");
const SuperAdmin = require("../models/SuperAdmin");

const { customerSignup, customerLogin, getCustomerProfile } = require("../controllers/customerController");
const { sellerSignup, sellerLogin, getSellerProfile } = require("../controllers/sellerController");
const { adminSignup, adminLogin, getAdminProfile } = require("../controllers/adminController");
const { superAdminSignup, superAdminLogin, getSuperAdminProfile } = require("../controllers/superAdminController");

// Helper mock response
function createMockRes() {
    return {
        statusCode: 200,
        data: null,
        status(code) {
            this.statusCode = code;
            return this;
        },
        json(payload) {
            this.data = payload;
            return this;
        },
    };
}

async function runTests() {
    console.log("Connecting to MongoDB Atlas...");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected successfully to:", mongoose.connection.name);

    const testId = Date.now();

    // 1. CUSTOMER TEST
    console.log("\n--- Testing Customer Auth & Profile ---");
    const customerEmail = `customer_${testId}@test.com`;
    const customerPassword = "password123";

    // Signup with full name
    const custSignupReq = {
        body: {
            name: "Johnathan Doe",
            email: customerEmail,
            password: customerPassword,
            phone: "+1234567890",
        },
    };
    const custSignupRes = createMockRes();
    await customerSignup(custSignupReq, custSignupRes);
    console.log("Customer Signup status:", custSignupRes.statusCode, "Success:", custSignupRes.data?.success);
    if (!custSignupRes.data?.success) throw new Error("Customer signup failed: " + custSignupRes.data?.message);

    // Login
    const custLoginReq = {
        body: {
            email: customerEmail,
            password: customerPassword,
        },
    };
    const custLoginRes = createMockRes();
    await customerLogin(custLoginReq, custLoginRes);
    console.log("Customer Login status:", custLoginRes.statusCode, "User Name:", custLoginRes.data?.user?.name);
    if (!custLoginRes.data?.token) throw new Error("Customer login did not return token");

    // Profile
    const custProfileReq = { user: { id: custLoginRes.data.user.id } };
    const custProfileRes = createMockRes();
    await getCustomerProfile(custProfileReq, custProfileRes);
    console.log("Customer Profile Name:", custProfileRes.data?.user?.name);
    if (custProfileRes.data?.user?.name !== "Johnathan Doe") {
        throw new Error("Customer profile name mismatch: " + custProfileRes.data?.user?.name);
    }

    // 2. SELLER TEST
    console.log("\n--- Testing Seller Auth & Profile ---");
    const sellerEmail = `seller_${testId}@test.com`;
    const sellerPassword = "password123";

    // Signup
    const sellerSignupReq = {
        body: {
            name: "Sarah Seller",
            storeName: `MegaMart_${testId}`,
            email: sellerEmail,
            password: sellerPassword,
            phone: "+1987654321",
        },
    };
    const sellerSignupRes = createMockRes();
    await sellerSignup(sellerSignupReq, sellerSignupRes);
    console.log("Seller Signup status:", sellerSignupRes.statusCode, "Success:", sellerSignupRes.data?.success);
    if (!sellerSignupRes.data?.success) throw new Error("Seller signup failed: " + sellerSignupRes.data?.message);

    // Login
    const sellerLoginReq = {
        body: {
            email: sellerEmail,
            password: sellerPassword,
        },
    };
    const sellerLoginRes = createMockRes();
    await sellerLogin(sellerLoginReq, sellerLoginRes);
    console.log("Seller Login status:", sellerLoginRes.statusCode, "User Name:", sellerLoginRes.data?.user?.name);
    if (!sellerLoginRes.data?.token) throw new Error("Seller login did not return token");

    // Profile
    const sellerProfileReq = { user: { id: sellerLoginRes.data.user.id } };
    const sellerProfileRes = createMockRes();
    await getSellerProfile(sellerProfileReq, sellerProfileRes);
    console.log("Seller Profile Name:", sellerProfileRes.data?.user?.name, "Store:", sellerProfileRes.data?.user?.storeName);
    if (sellerProfileRes.data?.user?.name !== "Sarah Seller") {
        throw new Error("Seller profile name mismatch: " + sellerProfileRes.data?.user?.name);
    }

    // 3. ADMIN TEST
    console.log("\n--- Testing Admin Auth & Profile ---");
    const adminEmail = `admin_${testId}@test.com`;
    const adminPassword = "password123";

    // Signup
    const adminSignupReq = {
        body: {
            name: "Alex Administrator",
            email: adminEmail,
            password: adminPassword,
            adminCode: "ADMIN2026",
            department: "Support",
        },
    };
    const adminSignupRes = createMockRes();
    await adminSignup(adminSignupReq, adminSignupRes);
    console.log("Admin Signup status:", adminSignupRes.statusCode, "Success:", adminSignupRes.data?.success);
    if (!adminSignupRes.data?.success) throw new Error("Admin signup failed: " + adminSignupRes.data?.message);

    // Login
    const adminLoginReq = {
        body: {
            email: adminEmail,
            password: adminPassword,
        },
    };
    const adminLoginRes = createMockRes();
    await adminLogin(adminLoginReq, adminLoginRes);
    console.log("Admin Login status:", adminLoginRes.statusCode, "User Name:", adminLoginRes.data?.user?.name);
    if (!adminLoginRes.data?.token) throw new Error("Admin login did not return token");

    // Profile
    const adminProfileReq = { user: { id: adminLoginRes.data.user.id } };
    const adminProfileRes = createMockRes();
    await getAdminProfile(adminProfileReq, adminProfileRes);
    console.log("Admin Profile Name:", adminProfileRes.data?.user?.name, "Dept:", adminProfileRes.data?.user?.department);
    if (adminProfileRes.data?.user?.name !== "Alex Administrator") {
        throw new Error("Admin profile name mismatch: " + adminProfileRes.data?.user?.name);
    }

    // 4. SUPER ADMIN TEST
    console.log("\n--- Testing Super Admin Auth & Profile ---");
    const superAdminEmail = `superadmin_${testId}@test.com`;
    const superAdminPassword = "password123";

    // Signup
    const superAdminSignupReq = {
        body: {
            name: "Samantha SuperAdmin",
            email: superAdminEmail,
            password: superAdminPassword,
            masterKey: "MASTER2026",
            role: "SUPER_ADMIN",
        },
    };
    const superAdminSignupRes = createMockRes();
    await superAdminSignup(superAdminSignupReq, superAdminSignupRes);
    console.log("SuperAdmin Signup status:", superAdminSignupRes.statusCode, "Success:", superAdminSignupRes.data?.success);
    if (!superAdminSignupRes.data?.success) throw new Error("SuperAdmin signup failed: " + superAdminSignupRes.data?.message);

    // Login
    const superAdminLoginReq = {
        body: {
            email: superAdminEmail,
            password: superAdminPassword,
        },
    };
    const superAdminLoginRes = createMockRes();
    await superAdminLogin(superAdminLoginReq, superAdminLoginRes);
    console.log("SuperAdmin Login status:", superAdminLoginRes.statusCode, "User Name:", superAdminLoginRes.data?.user?.name);
    if (!superAdminLoginRes.data?.token) throw new Error("SuperAdmin login did not return token");

    // Profile
    const superAdminProfileReq = { user: { id: superAdminLoginRes.data.user.id } };
    const superAdminProfileRes = createMockRes();
    await getSuperAdminProfile(superAdminProfileReq, superAdminProfileRes);
    console.log("SuperAdmin Profile Name:", superAdminProfileRes.data?.user?.name, "Role:", superAdminProfileRes.data?.user?.role);
    if (superAdminProfileRes.data?.user?.name !== "Samantha SuperAdmin") {
        throw new Error("SuperAdmin profile name mismatch: " + superAdminProfileRes.data?.user?.name);
    }

    // Cleanup test data
    console.log("\nCleaning up test records...");
    await Customer.deleteOne({ email: customerEmail });
    await Seller.deleteOne({ email: sellerEmail });
    await Admin.deleteOne({ email: adminEmail });
    await SuperAdmin.deleteOne({ email: superAdminEmail });

    console.log("\nALL 4 ROLES AUTH & PROFILE TESTS PASSED SUCCESSFULLY! 🎉");
    await mongoose.connection.close();
}

runTests().catch((err) => {
    console.error("TEST FAILED:", err);
    process.exit(1);
});
