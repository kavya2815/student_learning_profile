import React from "react";

const Navbar = () => {
  return (
    <div style={styles.navbar}>
      Student Analytics System
    </div>
  );
};

const styles = {
  navbar: {
    height: "60px",
    background: "#ffffff",
    borderBottom: "1px solid #e5e7eb",
    position: "fixed",
    left: "220px",
    right: 0,
    top: 0,
    display: "flex",
    alignItems: "center",
    paddingLeft: "20px",
    fontWeight: "600",
    color: "#0f172a",
  },
};

export default Navbar;