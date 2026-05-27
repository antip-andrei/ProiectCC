import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { login, register } from "../services/authService";

import { setToken } from "../auth";

import "./AuthPage.css";

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function AuthPage() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    username: "",
    password: "",
    description: "",
    image_file: null,
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    const base64 = await fileToBase64(file);

    setForm((prev) => ({
      ...prev,
      image_file: base64,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      if (isLogin) {
        const res = await login(form.username, form.password);
        setToken(res.access_token);
      } else {
        await register({
          username: form.username,
          password: form.password,
          description: form.description,
          image_file: form.image_file,
        });

        const res = await login(form.username, form.password);
        setToken(res.access_token);
      }

      window.dispatchEvent(new Event("auth-change"));
      navigate("/");
    } catch (err) {
      console.error("Auth error:", err);
      alert("Authentication failed");
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="logo">FoodShare</h1>

        <h2>{isLogin ? "Login" : "Create Account"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />

          {!isLogin && (
            <>
              <input
                type="text"
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleChange}
              />

              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />

              {form.image_file && (
                <div className="preview">
                  <img src={form.image_file} alt="preview" />
                </div>
              )}
            </>
          )}

          <button type="submit">
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        <p className="switch">
          {isLogin ? "Don't have an account?" : "Already have an account?"}

          <span
            onClick={() => setIsLogin(!isLogin)}
            style={{ cursor: "pointer", marginLeft: 5, color: "blue" }}
          >
            {isLogin ? "Register" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}