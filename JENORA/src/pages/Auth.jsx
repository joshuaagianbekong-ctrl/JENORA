import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Auth() {

    const navigate = useNavigate();
    const [mode, setMode] = useState("signup");
    const [message, setMessage] = useState(null);
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { signup, login } = useAuth();

    function onSubmit(data) {
        const result = mode === "signup"
            ? signup(data.email, data.password)
            : login(data.email, data.password);
            navigate("/");
        setMessage(result);
    }

    function switchMode(newMode) {
        setMode(newMode);
        setMessage(null);
    }

    function handleLogout() {
        logout();
        setMessage(null);
    }

    return (
        <div className="page">
            <div className="container">
                <div className="auth-container">
                    <h1>
                    <div className="page-title">{mode === "signup" ? "Sign Up" : "Login"}</div>
                    </h1>
                    {message && (
                        <div
                            style={{
                                border: `2px solid ${message.success ? "green" : "crimson"}`,
                                color: message.success ? "green" : "crimson",
                                borderRadius: "6px",
                                padding: "10px",
                                marginBottom: "15px",
                                textAlign: "center",
                            }}
                        >
                            {message.message}
                        </div>
                    )}

                    <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
                        <div className="form-group">
                            <label className="form-label" htmlFor="email">Email</label>
                            <input
                                className={errors.email ? "form-input input-error" : "form-input"}
                                type="email"
                                placeholder="adebayo@email.com"
                                id="email"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a correct email" },
                                })}
                            />
                            {errors.email && <span className="form-error">{errors.email.message}</span>}
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="password">Password</label>
                            <input
                                className={errors.password ? "form-input input-error" : "form-input"}
                                type="password"
                                placeholder="**************"
                                id="password"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: { value: 6, message: "Password must be at least 6 characters" },
                                    maxLength: { value: 12, message: "Password must be at most 12 characters" },
                                })}
                            />
                            {errors.password && <span className="form-error">{errors.password.message}</span>}
                        </div>

                        <button type="submit" className="btn btn-primary btn-large">
                            {mode === "signup" ? "Sign Up" : "Login"}
                        </button>
                    </form>

                    <div className="auth-switch">
                        {mode === "signup" ? (
                            <p>
                                Already have an account?{" "}
                                <span className="auth-link" onClick={() => switchMode("login")}>Login</span>
                            </p>
                        ) : (
                            <p>
                                Don't have an account?{" "}
                                <span className="auth-link" onClick={() => switchMode("signup")}>Sign Up</span>
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}