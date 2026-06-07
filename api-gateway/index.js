import express from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Marketplace API",
      version: "1.0.0",
      description: "Documentación de la API del marketplace"
    },
    servers: [
      {
        url: "http://localhost:3000"
      }
    ]
  },
  apis: ["./docs/*.js"] // aquí leerá la documentación
};

const swaggerSpec = swaggerJsdoc(options);

const app = express();

app.use("/auth", createProxyMiddleware({
  target: "http://127.0.0.1:3001/auth",
  changeOrigin: true
}));

app.use("/users", createProxyMiddleware({
  target: "http://127.0.0.1:3002/users",
  changeOrigin: true
}));

app.use("/products", createProxyMiddleware({
  target: "http://localhost:3003",
  changeOrigin: true
}));

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.listen(3000, () => {
  console.log("Gateway en 3000");
});