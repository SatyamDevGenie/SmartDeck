/**
 * Server Entry Point
 * 
 * Starts the Express server for the JSON-to-PPT backend service.
 * Imports the configured app and starts listening on the specified port.
 * 
 * @author Satyam Sawant
 * @version 1.0.0
 */

import app from "./app.js";

// Server Configuration
const PORT = 5000;

// Start the server
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
