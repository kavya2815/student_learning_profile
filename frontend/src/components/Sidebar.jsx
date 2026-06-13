import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div style={styles.sidebar}>
      <div style={styles.logoBox}>
        <div style={styles.logo}>SA</div>
        <div>
          <h3 style={{ margin: 0 }}>STUDENT AI</h3>
          <p style={{ margin: 0, fontSize: "12px" }}>Admin Panel</p>
        </div>
      </div>

      <Link
        to="/dashboard"
        style={{
          ...styles.link,
          ...(isActive("/dashboard") ? styles.active : {}),
        }}
      >
        🏠 Dashboard
      </Link>

      <Link
        to="/students"
        style={{
          ...styles.link,
          ...(isActive("/students") ? styles.active : {}),
        }}
      >
        🎓 Students
      </Link>
    </div>
  );
};

const styles = {
  sidebar: {
    position: "fixed",
    left: 0,
    top: 0,
    width: "220px",
    height: "100vh",
    background: "#0f172a",
    color: "white",
    padding: "15px",
  },

  logoBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    paddingBottom: "15px",
    borderBottom: "1px solid #1e293b",
    marginBottom: "15px",
  },

  logo: {
    width: "35px",
    height: "35px",
    borderRadius: "8px",
    background: "#2563eb",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },

  link: {
    display: "block",
    padding: "10px",
    marginBottom: "8px",
    borderRadius: "8px",
    textDecoration: "none",
    color: "#cbd5e1",
    background: "#111827",
  },

  active: {
    background: "#2563eb",
    color: "white",
  },
};

export default Sidebar;