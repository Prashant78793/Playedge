import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const bgImg = "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80";

function Signup() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
    repeatPassword: "",
    terms: false,
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.fullName || !form.email || !form.username || !form.password || !form.repeatPassword) {
      setError("All fields are required.");
      return;
    }
    if (form.password !== form.repeatPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!form.terms) {
      setError("You must agree to the Terms of User.");
      return;
    }
    // Check if user exists
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u) => u.username === form.username || u.email === form.email)) {
      setError("Username or email already exists.");
      return;
    }
    users.push({
      fullName: form.fullName,
      email: form.email,
      username: form.username,
      password: form.password,
    });
    localStorage.setItem("users", JSON.stringify(users));
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left: Image with gradient overlay */}
      <div className="hidden md:flex w-1/2 relative">
        <img src={bgImg} alt="signup bg" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500 opacity-70"></div>
      </div>
      {/* Right: Signup form */}
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 bg-white dark:bg-slate-900 px-8 py-12">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Sign Up</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-slate-700 dark:text-slate-200 mb-1">Full Name</label>
              <input type="text" name="fullName" value={form.fullName} onChange={handleChange} placeholder="Name..." className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50 dark:bg-slate-800 dark:text-white" />
            </div>
            <div>
              <label className="block text-slate-700 dark:text-slate-200 mb-1">Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email address..." className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50 dark:bg-slate-800 dark:text-white" />
            </div>
            <div>
              <label className="block text-slate-700 dark:text-slate-200 mb-1">Username</label>
              <input type="text" name="username" value={form.username} onChange={handleChange} placeholder="Username..." className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50 dark:bg-slate-800 dark:text-white" />
            </div>
            <div>
              <label className="block text-slate-700 dark:text-slate-200 mb-1">Password</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="********" className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50 dark:bg-slate-800 dark:text-white" />
            </div>
            <div>
              <label className="block text-slate-700 dark:text-slate-200 mb-1">Repeat Password</label>
              <input type="password" name="repeatPassword" value={form.repeatPassword} onChange={handleChange} placeholder="********" className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50 dark:bg-slate-800 dark:text-white" />
            </div>
            <div className="flex items-center">
              <input type="checkbox" name="terms" checked={form.terms} onChange={handleChange} className="mr-2" />
              <span className="text-slate-700 dark:text-slate-200 text-sm">I agree to the Terms of User</span>
            </div>
            {error && <div className="text-red-500 text-sm">{error}</div>}
            <button type="submit" className="w-full py-2 rounded bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold text-lg shadow hover:from-pink-600 hover:to-purple-600 transition-colors">Sign Up</button>
          </form>
          <div className="flex justify-end mt-4">
            <Link to="/login" className="text-pink-500 hover:underline font-medium">Sign in →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup; 