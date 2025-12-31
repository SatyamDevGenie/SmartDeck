# JSON-to-PPT Backend Service

## Overview

This is a Node.js/Express backend service that converts JSON data into PowerPoint presentations (.pptx files). The service accepts structured JSON input, generates professional PowerPoint presentations, and stores them in Azure Blob Storage, returning download URLs for the generated files.

## 🚀 Key Features

- **JSON to PowerPoint Conversion**: Transform structured JSON data into professional .pptx presentations
- **Multiple Slide Types**: Support for text, chart, and table slides
- **Cloud Storage Integration**: Automatic upload to Azure Blob Storage
- **Schema Validation**: Strict JSON schema validation for data integrity
- **Conditional Rendering**: Include/exclude slides based on boolean conditions
- **RESTful API**: Simple HTTP API for easy integration

## 🏗️ Architecture

### Technology Stack
- **Node.js** with ES Modules
- **Express.js** (v5.2.1) - Web framework
- **PPTXGenJS** (v4.0.1) - PowerPoint generation
- **Azure Storage Blob** (v12.29.1) - Cloud storage
- **AJV** (v8.17.1) - JSON Schema validation
- **dotenv** - Environment configuration

### Project Structure

```
backend/
├── app.js                          # Express application setup
├── server.js                       # Application entry point (port 5000)
├── package.json                    # Dependencies and project metadata
├── .env                           # Environment variables (Azure config)
│
├── routes/
│   └── ppt.routes.js              # API routes (/api/ppt/generate)
│
├── services/
│   ├── ppt.service.js             # PowerPoint generation logic
│   └── storage.service.js         # Azure Blob Storage operations
│
├── builders/                      # Slide content builders
│   ├── text.builder.js           # Text slide construction
│   ├── chart.builder.js          # Chart slide construction
│   └── table.builder.js          # Table slide construction
│
├── schemas/
│   └── presentation.schema.json   # JSON Schema for validation
│
└── config/
    └── azure.js                   # Azure Blob Storage client
```

## 📋 API Documentation

### Generate PowerPoint Presentation

**Endpoint:** `POST /api/ppt/generate`

**Request Body:**
```json
{
  "title": "My Presentation",
  "slides": [
    {
      "type": "text",
      "title": "Welcome Slide",
      "text": "This is the content of the slide",
      "condition": true
    },
    {
      "type": "chart",
      "title": "Sales Data",
      "chart": [
        {
          "name": "Q1 Sales",
          "labels": ["Jan", "Feb", "Mar"],
          "values": [100, 150, 200]
        }
      ],
      "condition": true
    },
    {
      "type": "table",
      "title": "Data Table",
      "table": [
        ["Header 1", "Header 2", "Header 3"],
        ["Row 1 Col 1", "Row 1 Col 2", "Row 1 Col 3"],
        ["Row 2 Col 1", "Row 2 Col 2", "Row 2 Col 3"]
      ],
      "condition": true
    }
  ]
}
```

**Response:**
```json
{
  "message": "PPT Generated Successfully",
  "downloadUrl": "https://yourstorageaccount.blob.core.windows.net/ppt-files/ppt-1640995200000.pptx"
}
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
AZURE_STORAGE_CONNECTION_STRING=your_azure_storage_connection_string_here
```

### Azure Blob Storage Setup

1. Create an Azure Storage Account
2. Create a container named `ppt-files`
3. Get the connection string from Azure Portal
4. Add it to your `.env` file

## 📊 Slide Types

### 1. Text Slides
- **Purpose**: Display title and body text
- **Properties**: `title` (optional), `text` (required)
- **Layout**: Title at top, body text below

### 2. Chart Slides
- **Purpose**: Display bar charts with data visualization
- **Properties**: `chart` array with data series
- **Data Format**: Each series has `name`, `labels`, and `values`
- **Chart Type**: Bar charts (configurable in builder)

### 3. Table Slides
- **Purpose**: Display tabular data
- **Properties**: `table` as 2D array of strings
- **Format**: First row typically used as headers

## 🔄 Request Flow

1. **Request Validation**: AJV validates incoming JSON against schema
2. **PPT Generation**: Service creates PowerPoint using PPTXGenJS
3. **Slide Building**: Appropriate builder constructs each slide based on type
4. **File Creation**: PPT saved locally with timestamp filename
5. **Cloud Upload**: File uploaded to Azure Blob Storage
6. **Response**: Download URL returned to client

## 🛠️ Development

### Installation

```bash
cd backend
npm install
```

### Running the Server

```bash
npm start
# or
node server.js
```

Server runs on `http://localhost:5000`

### Testing the API

```bash
curl -X POST http://localhost:5000/api/ppt/generate \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Presentation",
    "slides": [
      {
        "type": "text",
        "title": "Hello World",
        "text": "This is a test slide"
      }
    ]
  }'
```

## 📝 Schema Validation

The service uses JSON Schema validation to ensure data integrity. The schema defines:

- **Required fields**: `title` and `slides`
- **Slide types**: Must be "text", "chart", or "table"
- **Data formats**: Specific structure for each slide type
- **Optional fields**: `condition` for conditional rendering

## 🔒 Security Considerations

- Environment variables for sensitive configuration
- Input validation via JSON Schema
- Azure Blob Storage for secure file storage
- No file system persistence (files uploaded then removed)

## 🚀 Deployment

### Prerequisites
- Node.js runtime
- Azure Storage Account
- Environment variables configured

### Production Setup
1. Set up Azure Storage Account and container
2. Configure environment variables
3. Deploy to your preferred hosting platform
4. Ensure port 5000 is accessible (or configure different port)

## 🔧 Extending the Service

### Adding New Slide Types

1. Create new builder in `builders/` directory
2. Add slide type to schema in `presentation.schema.json`
3. Update `ppt.service.js` to handle new type
4. Implement builder logic for new slide content

### Example: Adding Image Slides

```javascript
// builders/image.builder.js
export function buildImage(slide, data) {
    slide.addImage({
        path: data.imagePath,
        x: 0.5,
        y: 1.5,
        w: 9,
        h: 4
    });
}
```

## 📈 Performance Notes

- Files are generated synchronously (consider async for large presentations)
- Local file cleanup happens after Azure upload
- Memory usage scales with presentation size
- Consider implementing file size limits for production use

## 🐛 Troubleshooting

### Common Issues

1. **Azure Connection Errors**: Verify connection string and container exists
2. **Schema Validation Failures**: Check JSON structure against schema
3. **PPT Generation Errors**: Ensure data formats match expected structure
4. **File Upload Issues**: Verify Azure permissions and container access

### Error Responses

- `400 Bad Request`: Schema validation failed
- `500 Internal Server Error`: PPT generation or upload failed

## 📚 Dependencies

- **@azure/storage-blob**: Azure Blob Storage client
- **ajv**: JSON Schema validation
- **dotenv**: Environment variable management
- **express**: Web framework
- **pptxgenjs**: PowerPoint generation library

---

*This documentation covers the complete JSON-to-PPT backend service. For additional questions or contributions, refer to the source code and comments within each module.*