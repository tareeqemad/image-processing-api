# Image Processing API

A robust, production-ready **Image Processing API** built with TypeScript, Node.js, and Express. This API dynamically resizes images on-demand, implements intelligent caching to optimize performance, and provides a clean RESTful interface for image manipulation.

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Technologies Used](#-technologies-used)
- [How It Works](#-how-it-works)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Testing](#-testing)
- [Development](#-development)

---

## 🎯 Overview

This Image Processing API allows you to resize images dynamically through HTTP requests. It's designed with performance in mind, featuring:

- **Smart Caching System**: Processed images are cached to avoid redundant processing
- **Type-Safe Codebase**: Built entirely with TypeScript for better maintainability
- **Comprehensive Error Handling**: Clear, descriptive error messages with proper HTTP status codes
- **Production Ready**: Includes testing, linting, and formatting tools

---

## ✨ Features

- ✅ Dynamic image resizing via REST API
- ✅ Intelligent caching mechanism (images processed only once)
- ✅ TypeScript throughout the codebase
- ✅ Comprehensive test coverage
- ✅ ESLint + Prettier for code quality
- ✅ Environment variable support
- ✅ Detailed error messages with JSON responses
- ✅ Input validation for all parameters

---

## 🛠 Technologies Used

### Core Technologies

- **[Node.js](https://nodejs.org/)** - JavaScript runtime environment
- **[TypeScript](https://www.typescriptlang.org/)** - Typed superset of JavaScript
- **[Express.js](https://expressjs.com/)** (v5.2.1) - Fast, minimalist web framework
- **[Sharp](https://sharp.pixelplumbing.com/)** (v0.34.5) - High-performance image processing library

### Development Tools

- **[Jasmine](https://jasmine.github.io/)** (v5.13.0) - Behavior-driven testing framework
- **[Supertest](https://github.com/visionmedia/supertest)** (v7.1.4) - HTTP assertion library for API testing
- **[ESLint](https://eslint.org/)** (v8.57.0) - Code linting and quality assurance
- **[Prettier](https://prettier.io/)** (v3.7.4) - Code formatter
- **[Nodemon](https://nodemon.io/)** (v3.1.11) - Development server with auto-reload
- **[ts-node](https://typestrong.org/ts-node/)** (v10.9.2) - TypeScript execution engine

### Type Definitions

- `@types/express`, `@types/node`, `@types/jasmine`, `@types/sharp`, `@types/supertest`

---

## 🔄 How It Works

### Request Flow

1. **Client Request**: User sends a GET request with `filename`, `width`, and `height` parameters
2. **Validation**: API validates all input parameters (presence, type, and value)
3. **Cache Check**: System checks if a processed image with the requested dimensions already exists
4. **Processing**:
   - **If cached**: Returns the existing thumbnail immediately (no processing needed)
   - **If not cached**: 
     - Reads the original image from `/images/full/`
     - Resizes it using Sharp library
     - Saves the thumbnail to `/images/thumb/` with naming pattern: `{filename}_{width}x{height}.jpg`
     - Returns the processed image
5. **Response**: Sends the image file to the client

### Caching Mechanism

The caching system works by:
- Checking if a file exists at the expected thumbnail path before processing
- Using a consistent naming convention: `{filename}_{width}x{height}.jpg`
- Storing processed images in `/images/thumb/` directory
- Eliminating redundant processing for repeated requests

### Example Workflow

```
First Request:  GET /api/images?filename=fjord&width=300&height=300
                → Image not in cache
                → Process image (read, resize, save)
                → Return processed image
                ⏱ Processing time: ~50-100ms

Second Request: GET /api/images?filename=fjord&width=300&height=300
                → Image found in cache
                → Return cached image immediately
                ⏱ Response time: ~5-10ms (much faster!)
```

---

## 📂 Project Structure

```
image-processing-api/
│
├── src/                          # Source code (TypeScript)
│   ├── server.ts                # Express server setup and configuration
│   ├── routes/
│   │   └── imageRoutes.ts       # Image processing API routes
│   └── utilities/
│       └── imageProcessor.ts    # Core image processing logic
│
├── tests/                        # Test suite
│   ├── imageEndpoint.spec.ts    # API endpoint tests
│   ├── imageProcessor.spec.ts   # Unit tests for image processing
│   └── basic.spec.ts            # Basic functionality tests
│
├── images/                       # Image storage
│   ├── full/                    # Original images (input)
│   └── thumb/                   # Processed thumbnails (cached output)
│
├── build/                        # Compiled JavaScript (generated after build)
│
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
├── jasmine.json                  # Jasmine test configuration
├── .eslintrc.js                  # ESLint configuration
└── README.md                     # This file
```

---

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v14 or higher recommended)
- npm (comes with Node.js)

### Installation Steps

1. **Clone or download the project**

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Add images to process**:
   - Place your original images in the `images/full/` directory
   - Supported format: JPG/JPEG
   - Example: `images/full/fjord.jpg`

4. **Build the project** (optional for development, required for production):
   ```bash
   npm run build
   ```

5. **Start the server**:
   ```bash
   # Development mode (with auto-reload)
   npm run dev

   # Production mode
   npm start
   ```

6. **Server will start at**: `http://localhost:3000`

   > **Note**: You can change the port by setting the `PORT` environment variable:
   > ```bash
   > PORT=8080 npm start
   > ```

---

## 📖 Usage

### Basic Usage

Make a GET request to the API endpoint with the required parameters:

```bash
http://localhost:3000/api/images?filename=fjord&width=300&height=300
```

### Using cURL

```bash
curl "http://localhost:3000/api/images?filename=fjord&width=300&height=300" --output resized.jpg
```

### Using JavaScript (Fetch API)

```javascript
const response = await fetch('http://localhost:3000/api/images?filename=fjord&width=300&height=300');
const blob = await response.blob();
// Use the blob (image) as needed
```

### Using HTML

```html
<img src="http://localhost:3000/api/images?filename=fjord&width=300&height=300" alt="Resized Image">
```

---

## 📡 API Documentation

### Endpoint

**GET** `/api/images`

### Query Parameters

| Parameter | Type   | Required | Description                                    |
|-----------|--------|----------|------------------------------------------------|
| `filename` | string | Yes      | Image filename (without extension) from `/images/full/` |
| `width`   | number | Yes      | Desired width in pixels (must be positive integer) |
| `height`  | number | Yes      | Desired height in pixels (must be positive integer) |

### Example Request

```
GET /api/images?filename=fjord&width=300&height=300
```

### Success Response

- **Status Code**: `200 OK`
- **Content-Type**: `image/jpeg`
- **Body**: Image file (binary)

### Error Responses

#### 400 Bad Request

Missing or invalid parameters:

```json
{
  "error": "Bad Request",
  "message": "Missing or empty \"filename\" query parameter. Please provide a valid image filename."
}
```

```json
{
  "error": "Bad Request",
  "message": "Invalid dimensions. \"width\" and \"height\" must be positive integers."
}
```

#### 404 Not Found

Image file doesn't exist:

```json
{
  "error": "Not Found",
  "message": "Image \"nonexistent\" not found in the images/full directory."
}
```

#### 500 Internal Server Error

Unexpected server error:

```json
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred while processing the image."
}
```

---

## 🧪 Testing

### Run All Tests

```bash
npm test
```

This command will:
1. Compile TypeScript to JavaScript
2. Run the Jasmine test suite

### Test Coverage

The test suite includes:

#### Endpoint Tests (`imageEndpoint.spec.ts`)
- ✅ Valid request returns 200 status
- ✅ Missing filename returns 400
- ✅ Invalid dimensions return 400
- ✅ Non-existent image returns 404

#### Unit Tests (`imageProcessor.spec.ts`)
- ✅ Image resizing creates correct file
- ✅ Error handling for missing images
- ✅ Validation of width/height parameters

### Expected Output

```
Started
.Server is running on http://localhost:3000
.......

8 specs, 0 failures
Finished in 0.206 seconds
```

---

## 💻 Development

### Available Scripts

| Command           | Description                                    |
|-------------------|------------------------------------------------|
| `npm run build`   | Compile TypeScript to JavaScript in `/build`   |
| `npm start`       | Start production server from compiled code     |
| `npm run dev`     | Start development server with auto-reload      |
| `npm test`        | Run test suite                                 |
| `npm run lint`    | Check code quality with ESLint                 |
| `npm run format`  | Format code with Prettier                      |

### Development Workflow

1. **Make changes** to TypeScript files in `src/`
2. **Run in development mode**:
   ```bash
   npm run dev
   ```
   - Server auto-reloads on file changes
   - No need to rebuild manually

3. **Before committing**:
   ```bash
   npm run lint    # Check for errors
   npm run format  # Format code
   npm test        # Ensure tests pass
   ```

### Code Quality

- **ESLint**: Enforces coding standards and catches errors
- **Prettier**: Ensures consistent code formatting
- **TypeScript**: Provides type safety and better IDE support

---

## 🎓 Key Concepts

### Image Processing with Sharp

Sharp is a high-performance image processing library that:
- Handles multiple image formats
- Provides fast resizing algorithms
- Maintains image quality during processing
- Uses native bindings for optimal performance

### Caching Strategy

The caching mechanism:
- **File-based**: Uses the filesystem as cache storage
- **Deterministic naming**: `{filename}_{width}x{height}.jpg`
- **Lazy evaluation**: Images processed only when requested
- **Persistent**: Cache survives server restarts

### Type Safety

TypeScript provides:
- Compile-time error checking
- Better IDE autocomplete
- Self-documenting code through types
- Easier refactoring

---

## 📝 Notes

- Original images must be in JPG/JPEG format
- Processed images are saved as JPEG format
- The `images/thumb/` directory is created automatically if it doesn't exist
- Cache can be cleared by deleting files in `images/thumb/`
- Server port can be configured via `PORT` environment variable

---

## 🤝 Contributing

This is a project submission for Udacity's Full Stack JavaScript Developer Nanodegree. The project demonstrates:

- RESTful API design
- TypeScript implementation
- Image processing capabilities
- Testing best practices
- Code quality tools integration

---

## 📄 License

ISC

---

**Built with ❤️ using TypeScript, Node.js, and Express**
