# JSON-to-PPT Backend Service

A Node.js/Express service that converts JSON data into PowerPoint presentations and stores them in Azure Blob Storage.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your Azure Storage connection string

# Start the server
node server.js
```

Server runs on `http://localhost:5000`

## 📁 Project Structure

```
backend/
├── app.js                    # Express app configuration
├── server.js                 # Server entry point
├── package.json              # Dependencies and scripts
├── .env                      # Environment variables
│
├── routes/
│   └── ppt.routes.js         # API endpoints
│
├── services/
│   ├── ppt.service.js        # PowerPoint generation logic
│   └── storage.service.js    # Azure Blob Storage operations
│
├── builders/                 # Slide content builders
│   ├── text.builder.js       # Text slide construction
│   ├── chart.builder.js      # Chart slide construction
│   └── table.builder.js      # Table slide construction
│
├── schemas/
│   └── presentation.schema.json  # JSON validation schema
│
└── config/
    └── azure.js              # Azure client configuration
```

## 🔧 Environment Setup

Create a `.env` file:

```env
AZURE_STORAGE_CONNECTION_STRING=your_azure_connection_string_here
```

## 📋 API Usage

### Generate PowerPoint

**POST** `/api/ppt/generate`

```json
{
  "title": "My Presentation",
  "slides": [
    {
      "type": "text",
      "title": "Welcome",
      "text": "Hello World"
    },
    {
      "type": "chart",
      "chart": [
        {
          "name": "Sales Data",
          "labels": ["Q1", "Q2", "Q3"],
          "values": [100, 150, 200]
        }
      ]
    },
    {
      "type": "table",
      "table": [
        ["Header 1", "Header 2"],
        ["Row 1 Col 1", "Row 1 Col 2"]
      ]
    }
  ]
}
```

**Response:**
```json
{
  "message": "PPT Generated Successfully",
  "downloadUrl": "https://storage.blob.core.windows.net/ppt-files/ppt-123456789.pptx"
}
```

## 🏗️ Architecture

### Services Layer
- **ppt.service.js**: Core PowerPoint generation using PPTXGenJS
- **storage.service.js**: Azure Blob Storage file operations

### Builders Pattern
- **text.builder.js**: Handles text slide creation
- **chart.builder.js**: Handles bar chart slide creation  
- **table.builder.js**: Handles table slide creation

### Validation
- JSON Schema validation using AJV
- Schema defined in `schemas/presentation.schema.json`

## 🔄 Request Flow

1. **Validation**: Request validated against JSON schema
2. **Generation**: PowerPoint created using PPTXGenJS
3. **Building**: Slides built using appropriate builders
4. **Upload**: File uploaded to Azure Blob Storage
5. **Response**: Download URL returned to client

## 🛠️ Development

### Adding New Slide Types

1. Create builder in `builders/` directory:
```javascript
// builders/image.builder.js
export function buildImage(slide, data) {
    slide.addImage({
        path: data.imagePath,
        x: 0.5, y: 1.5, w: 9, h: 4
    });
}
```

2. Update schema in `schemas/presentation.schema.json`:
```json
{
  "type": {
    "enum": ["text", "chart", "table", "image"]
  }
}
```

3. Update service in `services/ppt.service.js`:
```javascript
import { buildImage } from "../builders/image.builder.js";

// In generatePPT function:
if (slideData.type === "image") buildImage(slide, slideData);
```

### Error Handling

All services include proper error handling:
- Schema validation errors return 400 status
- Service errors return 500 status with descriptive messages
- Azure upload failures are caught and handled

### Testing

```bash
# Test the API
curl -X POST http://localhost:5000/api/ppt/generate \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","slides":[{"type":"text","text":"Hello"}]}'
```

## 📦 Dependencies

- **express**: Web framework
- **pptxgenjs**: PowerPoint generation
- **@azure/storage-blob**: Azure Blob Storage client
- **ajv**: JSON Schema validation
- **dotenv**: Environment variable management

## 🔒 Security

- Environment variables for sensitive configuration
- Input validation via JSON Schema
- Azure Blob Storage for secure file hosting
- No persistent local file storage

---

*For detailed API documentation and examples, see PROJECT_DOCUMENTATION.md*