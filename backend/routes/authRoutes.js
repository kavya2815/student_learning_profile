import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();

// Demo login (no DB required for now)
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  // SIMPLE STATIC LOGIN (you can connect DB later)
  if (email === "admin@gmail.com" && password === "admin123") {
    const token = jwt.sign(
      { email },
      "secretkey123",
      { expiresIn: "1h" }
    );

    return res.json({
      success: true,
      token,
      message: "Login successful"
    });
  }

  return res.status(401).json({
    success: false,
    message: "Invalid credentials"
  });
});

export default router;