import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { isLoggedIn, logout } from "../auth";

import "./NavBar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const [logged, setLogged] = useState(isLoggedIn());

  useEffect(() => {
    const updateAuth = () => setLogged(isLoggedIn());

    window.addEventListener("auth-change", updateAuth);
    return () => window.removeEventListener("auth-change", updateAuth);
  }, []);

  function handleLogout() {
    logout();
    setLogged(false);
    window.dispatchEvent(new Event("auth-change"));
    navigate("/auth");
  }

  return (
    <header className="navbar">
      <div className="navbar__container">
        <div />

        <div
          className="navbar__logo"
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        >
          WasteLess
        </div>

        <div className="navbar__actions">
          {!logged ? (
            <button onClick={() => navigate("/auth")}>
              Login / Register
            </button>
          ) : (
            <>
              <button onClick={() => navigate(`/profile/${localStorage.getItem("user_id")}`)}>
                Profile
              </button>

              <button onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
