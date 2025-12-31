/**
 * Table Slide Builder
 * 
 * Constructs table-based slides for PowerPoint presentations.
 * Creates tables using 2D array data structure.
 * 
 * @author Satyam Sawant
 * @version 1.0.0
 */

/**
 * Build Table Slide
 * 
 * Creates a table slide using the provided tabular data.
 * First row is typically used as headers, subsequent rows as data.
 * 
 * @param {Object} slide - PPTXGenJS slide object
 * @param {Object} data - Slide data containing table information
 * @param {Array<Array<string>>} data.table - 2D array representing table data
 *   - First array: Column headers
 *   - Subsequent arrays: Row data
 * 
 * @example
 * const slideData = {
 *   table: [
 *     ["Product", "Price", "Stock"],
 *     ["Laptop", "$999", "15"],
 *     ["Mouse", "$25", "50"],
 *     ["Keyboard", "$75", "30"]
 *   ]
 * };
 * buildTable(slide, slideData);
 */
export function buildTable(slide, data) {
    // Add table to the slide with specified position and width
    slide.addTable(data.table, { 
        x: 0.5,  // X position (inches from left)
        y: 1.5,  // Y position (inches from top)
        w: 9     // Width (inches) - height auto-adjusts based on content
    });
}
