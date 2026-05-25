import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Redirect if already logged in
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      navigate("/home");
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "";
      const baseApiUrl = apiUrl.endsWith("/") ? apiUrl : `${apiUrl}/`;
      const response = await fetch(`${baseApiUrl}auth/v1/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess("Login successful! Redirecting...");
        
        // Save minimal user details locally for presentation
        localStorage.setItem("user", JSON.stringify(data.user));
        
        setTimeout(() => {
          navigate("/home");
        }, 1500);
      } else {
        setError(data.message || "Invalid email or password.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to connect to the server. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 px-4">
      <div className="w-[380px] bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl shadow-2xl text-white">
        
        <h1 className="text-3xl font-extrabold text-center mb-2 tracking-tight bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
          Welcome Back
        </h1>

        <p className="text-slate-300 text-center mb-6 text-sm font-medium">
          Login to your account
        </p>

        {error && (
          <div className="bg-red-500/25 border border-red-500/50 text-red-200 text-xs p-3 rounded-lg mb-4 text-center">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-emerald-500/25 border border-emerald-500/50 text-emerald-200 text-xs p-3 rounded-lg mb-4 text-center">
            {success}
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="font-medium text-xs text-slate-300 uppercase tracking-wider">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white/5 border border-white/10 focus:border-blue-400/80 outline-none px-4 py-2.5 rounded-xl transition-all duration-300 text-sm placeholder-slate-500 focus:bg-white/10 text-white"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-medium text-xs text-slate-300 uppercase tracking-wider">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="bg-white/5 border border-white/10 focus:border-blue-400/80 outline-none px-4 py-2.5 rounded-xl transition-all duration-300 text-sm placeholder-slate-500 focus:bg-white/10 text-white"
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-3 rounded-xl transition duration-300 mt-4 shadow-lg shadow-indigo-500/25 active:scale-[0.98] disabled:opacity-75 cursor-pointer"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-xs mt-6 text-slate-400">
          Don't have an account?{" "}
          <Link to="/singup" className="text-blue-400 font-bold hover:underline cursor-pointer ml-1">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;