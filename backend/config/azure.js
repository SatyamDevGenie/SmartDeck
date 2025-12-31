/**
 * Azure Blob Storage Configuration
 * 
 * Sets up Azure Blob Storage client and container for file operations.
 * Uses connection string from environment variables for authentication.
 * 
 * @author Satyam Sawant
 * @version 1.0.0
 */

import { BlobServiceClient } from "@azure/storage-blob";
import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

/**
 * Azure Blob Service Client
 * Initialized with connection string from environment variables
 */
const blobServiceClient = BlobServiceClient.fromConnectionString(
    process.env.AZURE_STORAGE_CONNECTION_STRING
);

/**
 * Container Client for PPT Files
 * Points to the 'ppt-files' container where generated presentations are stored
 * 
 * @type {ContainerClient}
 */
export const containerClient = blobServiceClient.getContainerClient("ppt-files");
