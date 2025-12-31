/**
 * PowerPoint Routes
 * 
 * Handles HTTP requests for PowerPoint generation functionality.
 * Provides endpoints for converting JSON data to PowerPoint presentations.
 * 
 * Routes:
 * - POST /generate - Generate PowerPoint from JSON data
 * 
 * @author Satyam Sawant
 * @version 1.0.0
 */

import express from "express";
import Ajv from "ajv";
import schema from "../schemas/presentation.schema.json" assert { type: "json" };
import { generatePPT } from "../services/ppt.service.js";
import { uploadToAzure } from "../services/storage.service.js";

const router = express.Router();

// Initialize JSON Schema validator
const ajv = new Ajv();
const validate = ajv.compile(schema);

/**
 * Generate PowerPoint Presentation
 * 
 * Accepts JSON payload with presentation structure, validates it against schema,
 * generates a PowerPoint file, uploads it to Azure Blob Storage, and returns
 * the download URL.
 * 
 * @route POST /generate
 * @param {Object} req.body - JSON payload containing presentation data
 * @param {string} req.body.title - Presentation title
 * @param {Array} req.body.slides - Array of slide objects
 * @returns {Object} Response with success message and download URL
 * @throws {400} Bad Request - If JSON schema validation fails
 * @throws {500} Internal Server Error - If PPT generation or upload fails
 */
router.post("/generate", async (req, res) => {
    // Validate request body against JSON schema
    if (!validate(req.body)) return res.status(400).json(validate.errors);

    try {
        // Generate PowerPoint file
        const file = await generatePPT(req.body);
        
        // Upload to Azure Blob Storage and get download URL
        const url = await uploadToAzure(file);

        // Return success response with download URL
        res.json({ message: "PPT Generated Successfully", downloadUrl: url });
    } catch (error) {
        console.error("Error generating PPT:", error);
        res.status(500).json({ error: "Failed to generate PowerPoint presentation" });
    }
});

export default router;
