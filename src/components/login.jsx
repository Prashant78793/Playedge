import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({
    usernameOrEmail: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(
      (u) =>
        (u.username === form.usernameOrEmail || u.email === form.usernameOrEmail) &&
        u.password === form.password
    );
    if (!user) {
      setError("Invalid username/email or password.");
      return;
    }
    // Optionally, set a logged-in flag
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Sign In</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-slate-700 dark:text-slate-200 mb-1">Username or Email</label>
            <input type="text" name="usernameOrEmail" value={form.usernameOrEmail} onChange={handleChange} placeholder="Username or Email..." className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50 dark:bg-slate-800 dark:text-white" />
          </div>
          <div>
            <label className="block text-slate-700 dark:text-slate-200 mb-1">Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="********" className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-pink-400 bg-gray-50 dark:bg-slate-800 dark:text-white" />
          </div>
          {error && <div className="text-red-500 text-sm">{error}</div>}
          <button type="submit" className="w-full py-2 rounded bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold text-lg shadow hover:from-pink-600 hover:to-purple-600 transition-colors">Sign In</button>
        </form>
        <div className="flex justify-end mt-4">
          <Link to="/signup" className="text-pink-500 hover:underline font-medium">Sign up →</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;

