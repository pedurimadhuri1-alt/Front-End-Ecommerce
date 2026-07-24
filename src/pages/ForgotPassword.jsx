import { useState } from "react";
import { forgotPassword } from "../api/authApi";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const submit = async (e) => {

        e.preventDefault();

        try {

            await forgotPassword({ email });

            alert("OTP sent to your email");

            navigate("/reset-password", {
                state: { email }
            });

        } catch (err) {

            alert(err.response?.data?.message || "Failed");

        }

    };

    return (

        <div className="flex justify-center mt-20">

            <form
                onSubmit={submit}
                className="bg-white shadow-lg p-8 rounded w-96"
            >

                <h2 className="text-3xl font-bold mb-6 text-center">
                    Forgot Password
                </h2>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    className="border w-full p-3 mb-5 rounded"
                    required
                />

                <button
                    className="w-full bg-yellow-400 py-3 rounded font-bold"
                >
                    Send OTP
                </button>

            </form>

        </div>

    );

}