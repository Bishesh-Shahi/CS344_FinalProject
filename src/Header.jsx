import { useContext, useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { CartContext } from "./contexts";

// Header Component: Displays the navigation bar and cart count.
export default function Header() {
  // Access the cart state from the global CartContext
  const [cart] = useContext(CartContext);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = localStorage.getItem("darkMode") === "true";
    setDarkMode(isDark);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  return (
    <nav>
      <Link to={"/"}>
        <h1 className="logo">Wazoo's Pizza</h1>
      </Link>
      <div className="nav-links">
        <Link to="/past">Past Orders</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/about">About</Link>
      </div>
      <div className="nav-cart">
        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "24px",
            marginRight: "15px",
          }}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
        🛒<span className="nav-cart-number">{cart.length}</span>
      </div>
    </nav>
  );
}
