/**
 * Text Slide Builder
 * 
 * Constructs text-based slides for PowerPoint presentations.
 * Handles title and body text positioning and formatting.
 * 
 * @author Satyam Sawant
 * @version 1.0.0
 */

/**
 * Build Text Slide
 * 
 * Creates a text slide with optional title and body content.
 * Positions title at the top and body text below with appropriate formatting.
 * 
 * @param {Object} slide - PPTXGenJS slide object
 * @param {Object} data - Slide data containing text content
 * @param {string} [data.title] - Optional slide title
 * @param {string} data.text - Main text content for the slide
 * 
 * @example
 * const slideData = {
 *   title: "Welcome to Our Presentation",
 *   text: "This slide contains important information about our project."
 * };
 * buildText(slide, slideData);
 */
export function buildText(slide, data) {
    // Add title text (if provided) at the top of the slide
    slide.addText(data.title || "", { 
        x: 0.5,        // X position (inches from left)
        y: 0.3,        // Y position (inches from top)
        fontSize: 24,   // Font size for title
        bold: true      // Bold formatting for title
    });
    
    // Add main body text below the title
    slide.addText(data.text, { 
        x: 0.5,        // X position (inches from left)
        y: 1.2,        // Y position (inches from top)
        fontSize: 16    // Font size for body text
    });
}
