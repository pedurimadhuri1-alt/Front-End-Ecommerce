import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { resetPassword } from "../api/authApi";

export default function ResetPassword() {

    const navigate = useNavigate();
    const location = useLocation();

    const [form, setForm] = useState({
        email: location.state?.email || "",
        otp: "",
        newPassword: ""
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await resetPassword(form);

            alert("Password Reset Successfully");

            navigate("/login");

        } catch (err) {

            alert(
                err.response?.data?.message ||
                "Reset Failed"
            );

        }

    };

    return (

        <div className="flex justify-center items-center min-h-screen bg-gray-100">

            <form
                onSubmit={handleSubmit}
                className="bg-white shadow-lg rounded-lg p-8 w-96"
            >

                <h2 className="text-3xl font-bold text-center mb-6">

                    Reset Password

                </h2>

                <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="border p-3 rounded w-full mb-4"
                    required
                />

                <input
                    type="text"
                    name="otp"
                    value={form.otp}
                    onChange={handleChange}
                    placeholder="Enter OTP"
                    className="border p-3 rounded w-full mb-4"
                    required
                />

                <input
                    type="password"
                    name="newPassword"
                    value={form.newPassword}
                    onChange={handleChange}
                    placeholder="New Password"
                    className="border p-3 rounded w-full mb-4"
                    required
                />

                <button
                    className="bg-green-600 hover:bg-green-700 text-white w-full py-3 rounded"
                >
                    Reset Password
                </button>

            </form>

        </div>

    );

}