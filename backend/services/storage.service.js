/**
 * Azure Storage Service
 * 
 * Handles file upload operations to Azure Blob Storage.
 * Provides functionality to upload generated PowerPoint files to the cloud
 * and return publicly accessible URLs.
 * 
 * @author Satyam Sawant
 * @version 1.0.0
 */

import fs from "fs";
import { containerClient } from "../config/azure.js";

/**
 * Upload File to Azure Blob Storage
 * 
 * Uploads a local file to Azure Blob Storage and returns the public URL.
 * The file is read from the local filesystem, uploaded to the configured
 * container, and then can be safely deleted from local storage.
 * 
 * @param {string} fileName - Name of the local file to upload
 * @returns {Promise<string>} Public URL of the uploaded file
 * @throws {Error} If file reading or upload fails
 * 
 * @example
 * const url = await uploadToAzure('ppt-1640995200000.pptx');
 * console.log('File available at:', url);
 */
export async function uploadToAzure(fileName) {
    try {
        // Get blob client for the specific file
        const blockBlob = containerClient.getBlockBlobClient(fileName);
        
        // Read file data from local filesystem
        const data = fs.readFileSync(fileName);
        
        // Upload file data to Azure Blob Storage
        await blockBlob.upload(data, data.length);
        
        // Clean up local file after successful upload
        fs.unlinkSync(fileName);
        
        // Return public URL of uploaded file
        return blockBlob.url;
    } catch (error) {
        console.error("Error uploading to Azure:", error);
        throw new Error("Failed to upload file to Azure Blob Storage");
    }
}
