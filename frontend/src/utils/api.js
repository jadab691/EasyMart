// Central API and Auth helper for EasyMart

const API_BASE = "http://localhost:5000";

// Helper to get role-specific storage keys
export function getStorageKeys(role = "customer") {
    const cleanRole = role.toLowerCase().replace(/[^a-z]/g, "");
    return {
        tokenKey: `easymart_${cleanRole}_token`,
        userKey: `easymart_${cleanRole}_user`,
    };
}

// Save authentication session
export function setAuthSession(role, token, user) {
    const { tokenKey, userKey } = getStorageKeys(role);
    if (token) localStorage.setItem(tokenKey, token);
    if (user) {
        localStorage.setItem(userKey, JSON.stringify(user));
        // Also keep general user key for components reading generic user
        localStorage.setItem("easymart_current_user", JSON.stringify({ ...user, role }));
        if (role === "customer") {
            // Keep existing customer profile key for backwards compatibility
            localStorage.setItem("easymart-profile", JSON.stringify({
                name: user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim() || "Customer",
                email: user.email || "",
                phone: user.phone || "+880 1XXXXXXXXX",
                address: user.address ? (typeof user.address === "string" ? user.address : `${user.address.street || ""} ${user.address.city || ""}`.trim()) : "Add your address",
                image: user.profileImage || "",
            }));
        }
    }
}

// Get saved authentication session
export function getAuthSession(role = "customer") {
    const { tokenKey, userKey } = getStorageKeys(role);
    const token = localStorage.getItem(tokenKey);
    const userStr = localStorage.getItem(userKey);
    let user = null;
    try {
        if (userStr) user = JSON.parse(userStr);
    } catch (e) {
        user = null;
    }
    return { token, user };
}

// Clear authentication session
export function clearAuthSession(role) {
    if (role) {
        const { tokenKey, userKey } = getStorageKeys(role);
        localStorage.removeItem(tokenKey);
        localStorage.removeItem(userKey);
    } else {
        ["customer", "seller", "admin", "superadmin"].forEach((r) => {
            const { tokenKey, userKey } = getStorageKeys(r);
            localStorage.removeItem(tokenKey);
            localStorage.removeItem(userKey);
        });
    }
    localStorage.removeItem("easymart_current_user");
}

// Generalized API request
export async function apiRequest(endpoint, options = {}) {
    const url = endpoint.startsWith("http") ? endpoint : `${API_BASE}${endpoint}`;
    
    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {}),
    };

    const config = {
        ...options,
        headers,
    };

    if (config.body && typeof config.body === "object" && !(config.body instanceof FormData)) {
        config.body = JSON.stringify(config.body);
    }

    try {
        const response = await fetch(url, config);
        const data = await response.json().catch(() => ({}));
        
        if (!response.ok) {
            throw new Error(data.message || `Request failed with status ${response.status}`);
        }
        
        return data;
    } catch (error) {
        throw error;
    }
}

// Role-based auth API calls
export const authApi = {
    // Signup
    signup: async (role, payload) => {
        let endpoint = `/api/${role}/signup`;
        if (role === "superadmin" || role === "super-admin") {
            endpoint = "/api/superadmin/signup";
        }
        const data = await apiRequest(endpoint, {
            method: "POST",
            body: payload,
        });

        if (data.success && data.token) {
            const user = data.user || data[role] || data.customer || data.seller || data.admin || data.superAdmin;
            setAuthSession(role, data.token, user);
        }
        return data;
    },

    // Login
    login: async (role, payload) => {
        let endpoint = `/api/${role}/login`;
        if (role === "superadmin" || role === "super-admin") {
            endpoint = "/api/superadmin/login";
        }
        const data = await apiRequest(endpoint, {
            method: "POST",
            body: payload,
        });

        if (data.success && data.token) {
            const user = data.user || data[role] || data.customer || data.seller || data.admin || data.superAdmin;
            setAuthSession(role, data.token, user);
        }
        return data;
    },

    // Get Profile
    getProfile: async (role) => {
        let endpoint = `/api/${role}/profile`;
        if (role === "superadmin" || role === "super-admin") {
            endpoint = "/api/superadmin/profile";
        }
        const { token } = getAuthSession(role);
        if (!token) throw new Error("No authentication token found. Please login.");

        const data = await apiRequest(endpoint, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (data.success) {
            const user = data.user || data[role] || data.customer || data.seller || data.admin || data.superAdmin;
            if (user) {
                setAuthSession(role, token, user);
            }
        }
        return data;
    },

    // Update Profile
    updateProfile: async (role, payload) => {
        let endpoint = `/api/${role}/profile`;
        if (role === "superadmin" || role === "super-admin") {
            endpoint = "/api/superadmin/profile";
        }
        const { token } = getAuthSession(role);
        if (!token) throw new Error("No authentication token found. Please login.");

        const data = await apiRequest(endpoint, {
            method: "PUT",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: payload,
        });

        if (data.success) {
            const user = data.user || data[role] || data.customer || data.seller || data.admin || data.superAdmin;
            if (user) {
                setAuthSession(role, token, user);
            }
        }
        return data;
    },
};
