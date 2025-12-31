/**
 * PowerPoint Generation Service
 * 
 * Core service for generating PowerPoint presentations from JSON data.
 * Uses PPTXGenJS library to create presentations with different slide types.
 * 
 * Supported slide types:
 * - text: Text-based slides with title and content
 * - chart: Bar chart slides with data visualization
 * - table: Table slides with tabular data
 * 
 * @author Satyam Sawant
 * @version 1.0.0
 */

import PPTXGenJS from "pptxgenjs";
import { buildText } from "../builders/text.builder.js";
import { buildChart } from "../builders/chart.builder.js";
import { buildTable } from "../builders/table.builder.js";

/**
 * Generate PowerPoint Presentation
 * 
 * Creates a PowerPoint presentation from the provided JSON payload.
 * Iterates through slides and uses appropriate builders based on slide type.
 * Supports conditional slide rendering based on the 'condition' property.
 * 
 * @param {Object} payload - The presentation data
 * @param {string} payload.title - Presentation title
 * @param {Array} payload.slides - Array of slide objects
 * @param {string} payload.slides[].type - Slide type: 'text', 'chart', or 'table'
 * @param {boolean} [payload.slides[].condition=true] - Whether to include this slide
 * @returns {Promise<string>} The generated filename
 * 
 * @example
 * const payload = {
 *   title: "My Presentation",
 *   slides: [
 *     {
 *       type: "text",
 *       title: "Welcome",
 *       text: "Hello World",
 *       condition: true
 *     }
 *   ]
 * };
 * const filename = await generatePPT(payload);
 */
export async function generatePPT(payload) {
    // Initialize PowerPoint generator
    const pptx = new PPTXGenJS();
    pptx.title = payload.title;

    // Process each slide in the payload
    for (const slideData of payload.slides) {
        // Skip slides with condition set to false
        if (slideData.condition === false) continue;
        
        // Create new slide
        const slide = pptx.addSlide();

        // Build slide content based on type
        if (slideData.type === "text") buildText(slide, slideData);
        if (slideData.type === "chart") buildChart(slide, pptx, slideData);
        if (slideData.type === "table") buildTable(slide, slideData);
    }

    // Generate unique filename with timestamp
    const fileName = `ppt-${Date.now()}.pptx`;
    
    // Write PowerPoint file to disk
    await pptx.writeFile({ fileName });
    
    return fileName;
}
