# EasyMart Backend - Authentication System

## 📁 Folder Structure

```
Backend/
├── config/
│   └── db.js                    # MongoDB connection configuration
├── controllers/
│   ├── customerController.js    # Customer authentication logic
│   ├── adminController.js       # Admin authentication logic
│   ├── superAdminController.js  # Super Admin authentication logic
│   └── sellerController.js      # Seller authentication logic
├── middleware/
│   └── auth.js                  # JWT verification & user type validation
├── models/
│   ├── Customer.js              # Customer schema
│   ├── Admin.js                 # Admin schema
│   ├── SuperAdmin.js            # Super Admin schema
│   └── Seller.js                # Seller schema
├── routes/
│   ├── customerRoutes.js        # Customer endpoints
│   ├── adminRoutes.js           # Admin endpoints
│   ├── superAdminRoutes.js      # Super Admin endpoints
│   └── sellerRoutes.js          # Seller endpoints
├── utils/
│   ├── tokenGenerator.js        # JWT token generation
│   └── errorHandler.js          # Error handling utility
├── .env                         # Environment variables
├── Server.js                    # Main server file
├── package.json
└── package-lock.json
```

## 🚀 Setup Instructions

### 1. Install Dependencies
```bash
cd Backend
npm install
```

### 2. Configure Environment Variables
Update the `.env` file with your MongoDB connection string:

```
PORT=5000
MONGODB_URI=mongodb://jadab_test_db:<db_password>@ac-bpxyrj6-shard-00-00.wax2kyx.mongodb.net:27017,ac-bpxyrj6-shard-00-01.wax2kyx.mongodb.net:27017,ac-bpxyrj6-shard-00-02.wax2kyx.mongodb.net:27017/?ssl=true&replicaSet=atlas-fckcw6-shard-0&authSource=admin&appName=Cluster0
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

### 3. Start the Server
```bash
npm run dev      # Development mode with nodemon
npm start        # Production mode
```

The server will run on `http://localhost:5000`

---

## 📡 API Endpoints

### **CUSTOMER ROUTES** (`/api/customer`)

#### 1. Customer Signup
```
POST /api/customer/signup
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210"
}

Response:
{
  "success": true,
  "message": "Customer registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "customer": {
    "id": "userId",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com"
  }
}
```

#### 2. Customer Login
```
POST /api/customer/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "Logged in successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "customer": {
    "id": "userId",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com"
  }
}
```

#### 3. Get Customer Profile
```
GET /api/customer/profile
Authorization: Bearer <token>

Response:
{
  "success": true,
  "customer": {
    "_id": "userId",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "address": {...},
    "isActive": true,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

#### 4. Update Customer Profile
```
PUT /api/customer/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Smith",
  "phone": "9876543210",
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  }
}

Response:
{
  "success": true,
  "message": "Profile updated successfully",
  "customer": {...}
}
```

#### 5. Change Customer Password
```
PUT /api/customer/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "password123",
  "newPassword": "newPassword456"
}

Response:
{
  "success": true,
  "message": "Password changed successfully"
}
```

---

### **ADMIN ROUTES** (`/api/admin`)

#### 1. Admin Signup
```
POST /api/admin/signup
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Admin",
  "email": "admin@example.com",
  "password": "adminpass123",
  "phone": "9876543210",
  "department": "Sales"
}

Response:
{
  "success": true,
  "message": "Admin registered successfully",
  "token": "...",
  "admin": {
    "id": "adminId",
    "firstName": "Jane",
    "lastName": "Admin",
    "email": "admin@example.com",
    "department": "Sales"
  }
}
```

#### 2. Admin Login
```
POST /api/admin/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "adminpass123"
}
```

#### 3. Get Admin Profile
```
GET /api/admin/profile
Authorization: Bearer <token>
```

#### 4. Update Admin Profile
```
PUT /api/admin/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Admin",
  "phone": "9876543210",
  "department": "Support"
}
```

#### 5. Change Admin Password
```
PUT /api/admin/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "adminpass123",
  "newPassword": "newAdminpass456"
}
```

---

### **SUPER ADMIN ROUTES** (`/api/superadmin`)

#### 1. Super Admin Signup
```
POST /api/superadmin/signup
Content-Type: application/json

{
  "firstName": "Super",
  "lastName": "Admin",
  "email": "superadmin@example.com",
  "password": "superadminpass123",
  "phone": "9876543210",
  "role": "SUPER_ADMIN"
}

Response:
{
  "success": true,
  "message": "Super Admin registered successfully",
  "token": "...",
  "superAdmin": {
    "id": "superAdminId",
    "firstName": "Super",
    "lastName": "Admin",
    "email": "superadmin@example.com",
    "role": "SUPER_ADMIN"
  }
}
```

#### 2. Super Admin Login
```
POST /api/superadmin/login
Content-Type: application/json

{
  "email": "superadmin@example.com",
  "password": "superadminpass123"
}
```

#### 3. Get Super Admin Profile
```
GET /api/superadmin/profile
Authorization: Bearer <token>
```

#### 4. Update Super Admin Profile
```
PUT /api/superadmin/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "Super",
  "lastName": "Admin",
  "phone": "9876543210",
  "role": "SYSTEM_ADMIN"
}
```

#### 5. Change Super Admin Password
```
PUT /api/superadmin/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "superadminpass123",
  "newPassword": "newSuperAdminpass456"
}
```

---

### **SELLER ROUTES** (`/api/seller`)

#### 1. Seller Signup
```
POST /api/seller/signup
Content-Type: application/json

{
  "firstName": "Seller",
  "lastName": "Name",
  "email": "seller@example.com",
  "password": "sellerpass123",
  "phone": "9876543210",
  "storeName": "My Amazing Store",
  "storeDescription": "Best products online",
  "storeAddress": {
    "street": "456 Business Ave",
    "city": "Mumbai",
    "state": "MH",
    "zipCode": "400001",
    "country": "India"
  },
  "businessRegistration": "BR123456",
  "gstNumber": "18AABCT1234H1Z0",
  "bankDetails": {
    "accountHolder": "Seller Name",
    "accountNumber": "123456789012",
    "bankName": "HDFC Bank",
    "ifscCode": "HDFC0001234"
  }
}

Response:
{
  "success": true,
  "message": "Seller registered successfully",
  "token": "...",
  "seller": {
    "id": "sellerId",
    "firstName": "Seller",
    "lastName": "Name",
    "email": "seller@example.com",
    "storeName": "My Amazing Store",
    "isVerified": false
  }
}
```

#### 2. Seller Login
```
POST /api/seller/login
Content-Type: application/json

{
  "email": "seller@example.com",
  "password": "sellerpass123"
}
```

#### 3. Get Seller Profile
```
GET /api/seller/profile
Authorization: Bearer <token>
```

#### 4. Update Seller Profile
```
PUT /api/seller/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "Seller",
  "lastName": "Name",
  "phone": "9876543210",
  "storeDescription": "Updated store description",
  "bankDetails": {
    "accountHolder": "Seller Name",
    "accountNumber": "123456789012",
    "bankName": "ICICI Bank",
    "ifscCode": "ICIC0001234"
  }
}
```

#### 5. Change Seller Password
```
PUT /api/seller/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "sellerpass123",
  "newPassword": "newSellerpass456"
}
```

---

## 🔐 Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

The token is returned during login/signup and is valid for **7 days**.

---

## 📊 Database Schemas

### Customer Schema
- firstName, lastName, email, password (hashed)
- phone, address (street, city, state, zipCode, country)
- profileImage, isActive, timestamps

### Admin Schema
- firstName, lastName, email, password (hashed)
- phone, department, permissions
- profileImage, isActive, timestamps

### Super Admin Schema
- firstName, lastName, email, password (hashed)
- phone, role (SUPER_ADMIN/SYSTEM_ADMIN), permissions
- profileImage, isActive, timestamps

### Seller Schema
- firstName, lastName, email, password (hashed)
- phone, storeName, storeDescription, storeAddress
- businessRegistration, gstNumber, bankDetails
- profileImage, storeImage
- isVerified, verificationDate, isActive
- rating, totalProducts, totalOrders, timestamps

---

## ✅ Features Implemented

✓ User registration and login for all 4 user types
✓ JWT-based authentication
✓ Password hashing with bcryptjs
✓ Protected routes with middleware
✓ Role-based access control
✓ Password change functionality
✓ Profile management
✓ MongoDB integration with Mongoose
✓ Comprehensive error handling
✓ Email validation
✓ Account activation/deactivation

---

## 🛠 Technologies Used

- **Express.js** - Backend framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variables

---

## 📝 Notes

1. **Change JWT_SECRET** in `.env` file for production
2. **Update MongoDB URI** with your actual credentials
3. All passwords are hashed before storing
4. Tokens expire after 7 days
5. User types are validated on protected routes
6. Each user type has isolated endpoints

---

## 🚨 Error Handling

Common error responses:

```json
{
  "success": false,
  "message": "Error message here"
}
```

- **400**: Bad Request (missing required fields)
- **401**: Unauthorized (invalid credentials or no token)
- **403**: Forbidden (invalid user type or account deactivated)
- **404**: Not Found (user not found)
- **500**: Internal Server Error

---

## 📞 Support

For issues or questions, please check the error messages or review the code comments.
