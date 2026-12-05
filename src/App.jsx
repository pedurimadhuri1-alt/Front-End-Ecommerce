// ── imports MUST come first in ES modules ──────────────────────────────────
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AdminRoute from "./components/AdminRoute";
import Compare from "./pages/Compare";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyOtp from "./pages/VerifyOtp";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Address from "./pages/Address";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import TrackOrder from "./pages/TrackOrder";
import ReturnRequest from "./pages/ReturnRequest";
import AdminDashboard from "./pages/AdminDashboard";
import AdminProducts from "./pages/AdminProducts";
import AdminOrders from "./pages/AdminOrders";
import AdminUsers from "./pages/AdminUsers";
import AdminCoupons from "./pages/AdminCoupons";
import AddProduct from "./pages/AddProduct";
import AddCoupon from "./pages/AddCoupon";
import AdminSales from "./pages/AdminSales";
import AdminQuestions from "./pages/admin/AdminQuestions";
import AdminReturns from "./pages/AdminReturns";

// ── Purge stale recentProducts with invalid ObjectIds (runs once on load) ──
const VALID_OID = /^[a-f\d]{24}$/i;
try {
    const stored = JSON.parse(localStorage.getItem("recentProducts")) || [];
    const clean  = stored.filter((p) => p?._id && VALID_OID.test(p._id));
    if (clean.length !== stored.length) {
        localStorage.setItem("recentProducts", JSON.stringify(clean));
    }
} catch {
    localStorage.removeItem("recentProducts");
}

export default function App() {
    return (
        <BrowserRouter>
            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 2400,
                    style: { background: "#294A32", color: "#fff" },
                    success: { iconTheme: { primary: "#A8C98D", secondary: "#294A32" } },
                }}
            />
            <Navbar />
            <Routes>
                {/* ── User routes ── */}
                <Route path="/"               element={<Home />} />
                <Route path="/products"       element={<Home catalogOnly />} />
                <Route path="/search"         element={<Search />} />
                <Route path="/login"          element={<Login />} />
                <Route path="/register"       element={<Register />} />
                <Route path="/verify-otp"     element={<VerifyOtp />} />
                <Route path="/forgot-password"element={<ForgotPassword />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/product/:id"    element={<ProductDetails />} />
                <Route path="/cart"           element={<Cart />} />
                <Route path="/wishlist"       element={<Wishlist />} />
                <Route path="/address"        element={<Address />} />
                <Route path="/checkout"       element={<Checkout />} />
                <Route path="/orders"         element={<Orders />} />
                <Route path="/profile"        element={<Profile />} />
                <Route path="/track/:id"      element={<TrackOrder />} />
                <Route path="/compare"        element={<Compare />} />
                <Route path="/return"         element={<ReturnRequest />} />

                {/* ── Admin routes ── */}
                <Route path="/admin"                element={<AdminRoute><AdminDashboard /></AdminRoute>} />
                <Route path="/admin/products"       element={<AdminRoute><AdminProducts /></AdminRoute>} />
                <Route path="/admin/orders"         element={<AdminRoute><AdminOrders /></AdminRoute>} />
                <Route path="/admin/users"          element={<AdminRoute><AdminUsers /></AdminRoute>} />
                <Route path="/admin/coupons"        element={<AdminRoute><AdminCoupons /></AdminRoute>} />
                <Route path="/admin/add-product"    element={<AdminRoute><AddProduct /></AdminRoute>} />
                <Route path="/admin/add-coupon"     element={<AdminRoute><AddCoupon /></AdminRoute>} />
                <Route path="/admin/sales"          element={<AdminRoute><AdminSales /></AdminRoute>} />
                <Route path="/admin/questions"      element={<AdminRoute><AdminQuestions /></AdminRoute>} />
                <Route path="/admin/returns"        element={<AdminRoute><AdminReturns /></AdminRoute>} />
            </Routes>
            <Footer />
        </BrowserRouter>
    );
}
