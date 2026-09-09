# EasyMart Backend - API Testing Guide

## 🧪 Quick Start Testing

### Step 1: Start the Server
```bash
cd Backend
npm run dev
```

Server will run on: `http://localhost:5000`

### Step 2: Test with Postman, cURL, or Thunder Client

---

## 📋 Test Cases

### ✅ CUSTOMER AUTHENTICATION

#### 1. Customer Signup
```
POST http://localhost:5000/api/customer/signup
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210"
}

Expected: 201 Created ✓
Returns: token (save this for other requests)
```

#### 2. Customer Login
```
POST http://localhost:5000/api/customer/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Expected: 200 OK ✓
Returns: token
```

#### 3. Get Customer Profile (Protected Route)
```
GET http://localhost:5000/api/customer/profile
Authorization: Bearer <paste_your_token_here>

Expected: 200 OK ✓
Returns: Full customer profile
```

#### 4. Update Customer Profile
```
PUT http://localhost:5000/api/customer/profile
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

Expected: 200 OK ✓
```

#### 5. Change Password
```
PUT http://localhost:5000/api/customer/change-password
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "password123",
  "newPassword": "newPassword456"
}

Expected: 200 OK ✓
```

---

### ✅ ADMIN AUTHENTICATION

#### 1. Admin Signup
```
POST http://localhost:5000/api/admin/signup
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Admin",
  "email": "admin@example.com",
  "password": "adminpass123",
  "phone": "9876543210",
  "department": "Sales"
}

Expected: 201 Created ✓
```

#### 2. Admin Login
```
POST http://localhost:5000/api/admin/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "adminpass123"
}

Expected: 200 OK ✓
```

#### 3. Get Admin Profile
```
GET http://localhost:5000/api/admin/profile
Authorization: Bearer <admin_token>

Expected: 200 OK ✓
```

---

### ✅ SUPER ADMIN AUTHENTICATION

#### 1. Super Admin Signup
```
POST http://localhost:5000/api/superadmin/signup
Content-Type: application/json

{
  "firstName": "Super",
  "lastName": "Admin",
  "email": "superadmin@example.com",
  "password": "superadminpass123",
  "phone": "9876543210",
  "role": "SUPER_ADMIN"
}

Expected: 201 Created ✓
```

#### 2. Super Admin Login
```
POST http://localhost:5000/api/superadmin/login
Content-Type: application/json

{
  "email": "superadmin@example.com",
  "password": "superadminpass123"
}

Expected: 200 OK ✓
```

---

### ✅ SELLER AUTHENTICATION

#### 1. Seller Signup
```
POST http://localhost:5000/api/seller/signup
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

Expected: 201 Created ✓
```

#### 2. Seller Login
```
POST http://localhost:5000/api/seller/login
Content-Type: application/json

{
  "email": "seller@example.com",
  "password": "sellerpass123"
}

Expected: 200 OK ✓
```

#### 3. Get Seller Profile
```
GET http://localhost:5000/api/seller/profile
Authorization: Bearer <seller_token>

Expected: 200 OK ✓
```

---

## ❌ Error Testing

### Test 1: Missing Required Fields
```
POST http://localhost:5000/api/customer/signup
Content-Type: application/json

{
  "firstName": "John",
  "email": "john@example.com"
  // Missing lastName and password
}

Expected: 400 Bad Request ✓
Response: "Please provide all required fields"
```

### Test 2: Invalid Credentials
```
POST http://localhost:5000/api/customer/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "wrongpassword"
}

Expected: 401 Unauthorized ✓
Response: "Invalid email or password"
```

### Test 3: Access Without Token
```
GET http://localhost:5000/api/customer/profile
(No Authorization header)

Expected: 401 Unauthorized ✓
Response: "No token provided"
```

### Test 4: Duplicate Email
```
POST http://localhost:5000/api/customer/signup
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",  // Already registered
  "password": "password123",
  "phone": "9876543210"
}

Expected: 400 Bad Request ✓
Response: "Email already registered"
```

---

## 🔑 Sample Tokens (Format)

Tokens look like this:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1YTJjZjQxNzQ5ZjU2ZTQzMjE2ZWZmYSIsInVzZXJUeXBlIjoiY3VzdG9tZXIiLCJpYXQiOjE3MDUzMzQwODcsImV4cCI6MTcwNTkzODA4N30.3x9wZk...
```

**How to use in Postman:**
1. Copy token from signup/login response
2. Go to Authorization tab
3. Select Type: Bearer Token
4. Paste token in Token field
5. Send request

---

## 📊 Database Connection Check

To verify MongoDB is connected:
1. Start server with `npm run dev`
2. Look for console message: `MongoDB Connected: ac-bpxyrj6-shard-00-00.wax2kyx.mongodb.net`

If connection fails:
- Check `.env` file has correct MONGODB_URI
- Ensure MongoDB Atlas IP whitelist includes your IP
- Verify credentials in connection string

---

## 💾 Useful Testing Workflow

1. **Create Users** (Signup)
   - Create 1 customer, 1 admin, 1 superadmin, 1 seller

2. **Login & Get Tokens** (Login)
   - Keep tokens in separate tabs/variables

3. **Test Protected Routes** (Get Profile)
   - Use token for each user type

4. **Update Profiles** (Update)
   - Modify user data

5. **Change Passwords** (Change Password)
   - Try old password login (should fail)
   - Try new password login (should work)

---

## 🎯 Success Checklist

✓ All signup endpoints return token
✓ All login endpoints return token
✓ Protected routes require valid token
✓ Invalid tokens are rejected
✓ Passwords are hashed (not visible in database)
✓ User type validation works
✓ Profile updates work
✓ Password changes work
✓ Duplicate emails are rejected
✓ Missing fields are rejected

---

## 🐛 Debugging Tips

1. **Check MongoDB Connection**
   ```bash
   # In terminal, verify connection string
   echo $MONGODB_URI
   ```

2. **Validate Token**
   - Use jwt.io website to decode token
   - Check if user type matches

3. **Check Console Logs**
   - Server logs show connection status and errors

4. **Verify .env File**
   - Must be in Backend/ root directory
   - Reload terminal after changes

5. **Clear Cache**
   - Delete node_modules and reinstall if issues persist
   ```bash
   rm -rf node_modules
   npm install
   ```

---

## 📝 Notes

- Tokens expire in 7 days
- Passwords must be at least 6 characters
- Email validation is enforced
- Same email cannot be used for multiple accounts
- Seller store names must be unique
- Timestamps are automatically added to all records
