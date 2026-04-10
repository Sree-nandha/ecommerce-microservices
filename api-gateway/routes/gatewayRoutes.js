const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const router = express.Router();

// USER SERVICE
router.use(
  "/users",
  createProxyMiddleware({
    target: "http://localhost:5001",
    changeOrigin: true,
  })
);

// PRODUCT SERVICE
router.use(
  "/products",
  createProxyMiddleware({
    target: "http://localhost:5002",
    changeOrigin: true,
  })
);

// ORDER SERVICE
router.use(
  "/orders",
  createProxyMiddleware({
    target: "http://localhost:5003",
    changeOrigin: true,
  })
);

module.exports = router;