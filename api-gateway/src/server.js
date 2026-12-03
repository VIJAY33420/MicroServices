require('dotenv').config();


const express = require('express');
const cors = require('cors');

const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

app.use(cors());

const prefixFilter = (prefix) => (pathname) =>
  pathname === prefix || pathname.startsWith(`${prefix}/`);

app.get("/health", (req, res) => {
  res.json({
    service: "api-gateway",
    status: "OK"
  });
});

app.use(
  createProxyMiddleware({
    pathFilter: prefixFilter("/api/auth"),
    target: process.env.USER_ORDER_SERVICE_URL,
    changeOrigin: true
  })
);

app.use(
  createProxyMiddleware({
    pathFilter: prefixFilter("/api/orders"),
    target: process.env.USER_ORDER_SERVICE_URL,
    changeOrigin: true
  })
);

app.use(
  createProxyMiddleware({
    pathFilter: prefixFilter("/api/restaurants"),
    target: process.env.RESTAURANT_SERVICE_URL,
    changeOrigin: true
  })
);

const Port = process.env.PORT || 4000;

app.listen(Port, () => {
  console.log(`API Gateway running on port ${Port}`);
});