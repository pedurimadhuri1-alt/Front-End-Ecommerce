import API from "./axios";

// Register
export const registerUser = (data) =>
    API.post("/register", data);

// Login
export const loginUser = (data) =>
    API.post("/login", data);

// Verify OTP
export const verifyOtp = (data) =>
    API.post("/verify-otp", data);

// Resend OTP
export const resendOtp = (data) =>
    API.post("/resend-otp", data);

// Forgot Password
export const forgotPassword = (data) =>
    API.post("/forgot-password", data);

// Reset Password
export const resetPassword = (data) =>
    API.post("/reset-password", data);

// Refresh Token
export const refreshToken = (data) =>
    API.post("/refresh-token", data);

// Get Profile
export const getProfile = () =>
    API.get("/profile");

// Update Profile
export const updateProfile = (data) =>
    API.put("/update-profile", data);
