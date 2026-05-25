import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/login");
    } else {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, [navigate]);

  const handleLogout = async () => {
    try {
      // Clear cookie on backend
      const apiUrl = import.meta.env.VITE_API_URL || "";
      const baseApiUrl = apiUrl.endsWith("/") ? apiUrl : `${apiUrl}/`;
      await fetch(`${baseApiUrl}auth/v1/logout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });
      
      // Clear localStorage
      localStorage.removeItem("user");
      
      // Redirect to login
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
      // Fallback in case of server error
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-slate-900 text-white text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-tr from-slate-950 via-slate-900 to-indigo-950 text-white px-4">
      <div className="max-w-md w-full bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg shadow-2xl text-center">
        
        <div className="w-20 h-20 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-3xl font-extrabold mx-auto mb-6 shadow-lg shadow-indigo-500/30">
          {user?.name?.charAt(0).toUpperCase() || "U"}
        </div>
        
        <h1 className="text-3xl font-black mb-1 bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
          Welcome, {user?.name || "User"}!
        </h1>
        <p className="text-slate-400 text-sm mb-6">{user?.email}</p>

        <button
          onClick={handleLogout}
          className="w-full bg-red-600/80 hover:bg-red-600 border border-red-500/30 hover:border-red-500 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-lg shadow-red-950/20 active:scale-[0.98] cursor-pointer"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Home;