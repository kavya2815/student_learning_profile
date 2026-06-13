import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const Layout = () => {
  return (
    <div style={styles.wrapper}>
      <Sidebar />

      <div style={styles.main}>
        <div style={styles.header}>
          <h2>Student Analytics Admin Panel</h2>
          <p>Monitor performance, skills & progress</p>
        </div>

        <div style={styles.content}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    height: "100vh",
    background: "#f1f5f9",
  },
  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },
  header: {
    background: "#ffffff",
    padding: "15px 25px",
    borderBottom: "1px solid #e2e8f0",
  },
  content: {
    padding: "20px",
    overflowY: "auto",
  },
};

export default Layout;