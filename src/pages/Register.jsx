import { useState } from "react";
import { registerUser } from "../api/authApi";
import { useNavigate, Link } from "react-router-dom";
import GoogleSignInButton from "../components/GoogleSignInButton";
import "./Login.css"; // reuse the exact same CSS

export default function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [toast, setToast] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(""), 3500);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Basic validation
        if (!form.name.trim()) {
            showToast("Please enter your name");
            return;
        }
        if (form.password.length < 6) {
            showToast("Password must be at least 6 characters");
            return;
        }

        try {
            await registerUser(form);
            showToast("OTP sent to your email!");

            setTimeout(() => {
                navigate("/verify-otp", {
                    state: { email: form.email },
                });
            }, 1500);
        } catch (err) {
            showToast(
                err.response?.data?.message || "Registration failed. Please try again."
            );
        }
    };

    return (
        <div className="login-page">

            {/* Toast notification */}
            {toast && (
                <div
                    style={{
                        position: "fixed",
                        bottom: "28px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        background: "rgba(30, 42, 54, 0.92)",
                        color: "#fff",
                        padding: "12px 26px",
                        borderRadius: "6px",
                        fontSize: "0.88rem",
                        fontWeight: 600,
                        zIndex: 9999,
                        boxShadow: "0 4px 14px rgba(0,0,0,0.3)",
                        backdropFilter: "blur(8px)",
                        border: "1px solid rgba(255,255,255,0.15)",
                    }}
                >
                    {toast}
                </div>
            )}

            {/* Same scenic background as Login */}
            <div className="login-scene">
                <svg
                    viewBox="0 0 1600 900"
                    preserveAspectRatio="xMidYMax slice"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#e6eef2" />
                            <stop offset="45%" stopColor="#c7d9e2" />
                            <stop offset="100%" stopColor="#9fb7c9" />
                        </linearGradient>
                    </defs>

                    <rect x="0" y="0" width="1600" height="900" fill="url(#sky)" />

                    <path
                        d="M0,560 L60,500 130,545 210,470 300,530 380,455 470,520 560,460
                           650,540 740,470 830,545 920,480 1010,530 1100,460 1190,540
                           1280,475 1370,540 1460,485 1600,540 1600,900 0,900 Z"
                        fill="#93aec2"
                        opacity="0.75"
                    />

                    <g fill="#5f7a90">
                        <ellipse cx="820" cy="330" rx="95" ry="75" />
                        <ellipse cx="900" cy="290" rx="120" ry="95" />
                        <ellipse cx="1000" cy="330" rx="105" ry="82" />
                        <ellipse cx="880" cy="380" rx="140" ry="90" />
                        <ellipse cx="1010" cy="390" rx="100" ry="75" />
                        <ellipse cx="750" cy="380" rx="90" ry="70" />
                    </g>
                    <rect x="885" y="420" width="30" height="160" fill="#4a5f74" />

                    <path
                        d="M0,660 L70,610 150,650 230,595 320,645 410,590 500,640
                           590,600 680,650 770,605 860,655 950,600 1040,650
                           1130,610 1220,655 1310,600 1400,650 1490,605 1600,650
                           1600,900 0,900 Z"
                        fill="#42566a"
                    />

                    <g fill="#39495b">
                        <g transform="translate(220,560)">
                            <rect x="-4" y="0" width="8" height="55" />
                            <ellipse cx="0" cy="-8" rx="55" ry="14" />
                        </g>
                        <g transform="translate(1330,545)">
                            <rect x="-4" y="0" width="8" height="60" />
                            <ellipse cx="0" cy="-8" rx="60" ry="15" />
                        </g>
                        <g transform="translate(1420,590)">
                            <rect x="-3" y="0" width="6" height="40" />
                            <ellipse cx="0" cy="-6" rx="42" ry="11" />
                        </g>
                    </g>

                    <path
                        d="M0,760 L90,715 190,750 280,700 380,745 480,695 590,740
                           690,700 800,745 900,700 1010,745 1110,700 1220,745
                           1330,700 1440,745 1540,705 1600,730 1600,900 0,900 Z"
                        fill="#1f2c3a"
                    />

                    <g fill="#131c26">
                        <g transform="translate(120,745)">
                            <ellipse cx="0" cy="-20" rx="150" ry="16" />
                            <ellipse cx="-40" cy="-30" rx="70" ry="20" />
                            <ellipse cx="60" cy="-32" rx="80" ry="22" />
                            <rect x="-6" y="-10" width="12" height="70" />
                        </g>
                    </g>

                    <g fill="#0f1720" opacity="0.95">
                        <g transform="translate(390,800) scale(1.15)">
                            <ellipse cx="0" cy="0" rx="46" ry="20" />
                            <path
                                d="M-30,-8 Q-46,-40 -36,-52"
                                stroke="#0f1720"
                                strokeWidth="6"
                                fill="none"
                                strokeLinecap="round"
                            />
                            <path
                                d="M-30,10 L-40,45"
                                stroke="#0f1720"
                                strokeWidth="6"
                                fill="none"
                                strokeLinecap="round"
                            />
                            <path
                                d="M-10,14 L-14,48"
                                stroke="#0f1720"
                                strokeWidth="6"
                                fill="none"
                                strokeLinecap="round"
                            />
                            <path
                                d="M14,14 L18,48"
                                stroke="#0f1720"
                                strokeWidth="6"
                                fill="none"
                                strokeLinecap="round"
                            />
                            <path
                                d="M32,10 L42,45"
                                stroke="#0f1720"
                                strokeWidth="6"
                                fill="none"
                                strokeLinecap="round"
                            />
                            <path
                                d="M-36,-50 L-44,-64"
                                stroke="#0f1720"
                                strokeWidth="4"
                                fill="none"
                                strokeLinecap="round"
                            />
                            <path
                                d="M-36,-50 L-30,-66"
                                stroke="#0f1720"
                                strokeWidth="4"
                                fill="none"
                                strokeLinecap="round"
                            />
                        </g>
                        <g transform="translate(1230,815) scale(1.3) rotate(-4)">
                            <ellipse cx="0" cy="0" rx="46" ry="20" />
                            <path
                                d="M28,-8 Q46,-38 38,-52"
                                stroke="#0f1720"
                                strokeWidth="6"
                                fill="none"
                                strokeLinecap="round"
                            />
                            <path
                                d="M-32,10 L-42,45"
                                stroke="#0f1720"
                                strokeWidth="6"
                                fill="none"
                                strokeLinecap="round"
                            />
                            <path
                                d="M-10,14 L-14,48"
                                stroke="#0f1720"
                                strokeWidth="6"
                                fill="none"
                                strokeLinecap="round"
                            />
                            <path
                                d="M12,14 L16,48"
                                stroke="#0f1720"
                                strokeWidth="6"
                                fill="none"
                                strokeLinecap="round"
                            />
                            <path
                                d="M34,10 L44,45"
                                stroke="#0f1720"
                                strokeWidth="6"
                                fill="none"
                                strokeLinecap="round"
                            />
                            <path
                                d="M38,-50 L30,-64"
                                stroke="#0f1720"
                                strokeWidth="4"
                                fill="none"
                                strokeLinecap="round"
                            />
                            <path
                                d="M38,-50 L46,-66"
                                stroke="#0f1720"
                                strokeWidth="4"
                                fill="none"
                                strokeLinecap="round"
                            />
                        </g>
                    </g>

                    <g
                        stroke="#0f1720"
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                        opacity="0.85"
                    >
                        <path d="M40,880 Q50,850 45,880" />
                        <path d="M70,885 Q80,855 78,885" />
                        <path d="M1520,880 Q1530,850 1526,880" />
                        <path d="M1560,885 Q1570,855 1566,885" />
                        <path d="M600,890 Q610,865 606,890" />
                        <path d="M980,890 Q990,865 986,890" />
                    </g>
                </svg>
            </div>

            {/* Form card */}
            <form onSubmit={handleSubmit} className="login-card">
                <div className="login-tab">Register</div>

                {/* Name field */}
                <div className="login-field">
                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={handleChange}
                        className="login-input"
                        required
                        autoComplete="name"
                    />
                    <span className="login-icon">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <circle
                                cx="12"
                                cy="8"
                                r="4"
                                stroke="currentColor"
                                strokeWidth="1.6"
                            />
                            <path
                                d="M4 20c0-4 4-6 8-6s8 2 8 6"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                            />
                        </svg>
                    </span>
                </div>

                {/* Email field */}
                <div className="login-field">
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        className="login-input"
                        required
                        autoComplete="email"
                    />
                    <span className="login-icon">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <rect
                                x="3"
                                y="5"
                                width="18"
                                height="14"
                                rx="2"
                                stroke="currentColor"
                                strokeWidth="1.6"
                            />
                            <path
                                d="M3 7l9 6 9-6"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                            />
                        </svg>
                    </span>
                </div>

                {/* Password field */}
                <div className="login-field">
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        className="login-input"
                        required
                        autoComplete="new-password"
                    />
                    <span className="login-icon">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <rect
                                x="5"
                                y="10"
                                width="14"
                                height="10"
                                rx="2"
                                stroke="currentColor"
                                strokeWidth="1.6"
                            />
                            <path
                                d="M8 10V7a4 4 0 0 1 8 0v3"
                                stroke="currentColor"
                                strokeWidth="1.6"
                            />
                        </svg>
                    </span>
                </div>

                <button type="submit" className="login-button">
                    Create Account
                </button>

                {/* ── Google Sign-Up ── */}
                <GoogleSignInButton
                    onSuccess={(user) => {
                        if (user.role === "admin") navigate("/admin");
                        else navigate("/");
                    }}
                    onError={(msg) => showToast(msg)}
                />

                <div className="login-register-wrap">
                    Already have an account?{" "}
                    <Link to="/login" className="login-link-register">
                        Sign in
                    </Link>
                </div>
            </form>
        </div>
    );
}
