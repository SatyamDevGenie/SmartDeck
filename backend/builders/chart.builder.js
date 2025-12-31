/**
 * Chart Slide Builder
 * 
 * Constructs chart-based slides for PowerPoint presentations.
 * Creates bar charts using the provided data series.
 * 
 * @author Satyam Sawant
 * @version 1.0.0
 */

/**
 * Build Chart Slide
 * 
 * Creates a bar chart slide using the provided chart data.
 * Supports multiple data series with labels and values.
 * 
 * @param {Object} slide - PPTXGenJS slide object
 * @param {Object} pptx - PPTXGenJS presentation object (for chart types)
 * @param {Object} data - Slide data containing chart information
 * @param {Array} data.chart - Array of chart data series
 * @param {string} data.chart[].name - Series name
 * @param {Array<string>} data.chart[].labels - X-axis labels
 * @param {Array<number>} data.chart[].values - Y-axis values
 * 
 * @example
 * const slideData = {
 *   chart: [
 *     {
 *       name: "Q1 Sales",
 *       labels: ["Jan", "Feb", "Mar"],
 *       values: [100, 150, 200]
 *     }
 *   ]
 * };
 * buildChart(slide, pptx, slideData);
 */
export function buildChart(slide, pptx, data) {
    // Add bar chart to the slide with specified dimensions and position
    slide.addChart(pptx.ChartType.bar, data.chart, { 
        x: 0.5,  // X position (inches from left)
        y: 1.5,  // Y position (inches from top)
        w: 9,    // Width (inches)
        h: 4     // Height (inches)
    });
}
