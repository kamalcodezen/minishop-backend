import express from "express";
import prisma from "./lib/prisma";

const app = express();

app.use(express.json());

app.get("/health", async (req, res) => {
  res.status(200).json({
    success: true,
    message: "MiniShop API is running",
  });
});

app.get("/health/db", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      success: true,
      message: "Database connection is successful",
    });
  } catch (err) {
    console.error("Database connection failed:", err);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

export default app;
