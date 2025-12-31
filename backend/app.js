/**
 * Express Application Setup
 * 
 * Main application configuration for the JSON-to-PPT backend service.
 * Sets up middleware, routes, and exports the configured Express app.
 * 
 * @author Satyam Sawant
 * @version 1.0.0
 */

import express from "express";
import pptRoutes from "./routes/ppt.routes.js";

// Create Express application instance
const app = express();

// Middleware Configuration
app.use(express.json()); // Parse JSON request bodies

// Route Configuration
app.use("/api/ppt", pptRoutes); // Mount PPT routes under /api/ppt prefix

export default app;
