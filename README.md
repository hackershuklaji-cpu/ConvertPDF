# 📄 Convert PDF Website 

A full-stack web application that allows users to upload, convert, manage, and download PDF documents through a simple and user-friendly interface.

The application is designed to make common PDF operations fast, simple, and accessible from a web browser.

---

## 🚀 Features

### 📤 File Upload

* Upload PDF and supported document files.
* File type validation.
* File size validation.
* Secure file handling.

### 🔄 PDF Conversion

* Convert supported documents into PDF.
* Convert PDF files into supported document formats.
* Maintain document formatting as much as possible.

### 📑 PDF Management

* Merge multiple PDF files.
* Split PDF files.
* Compress PDF files.
* Rotate PDF pages.
* Delete uploaded files.

### ⬇️ Download

* Download converted files.
* Download processed PDF files.
* Automatically generate downloadable output files.

### 🎨 User Interface

* Responsive design.
* Simple and clean interface.
* Drag-and-drop file upload.
* Loading indicators during conversion.
* Success and error messages.

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Axios
* React Router

### Backend

* Node.js
* Express.js
* REST API

### File Handling

* Multer

### Authentication

* JWT *(if implemented)*
* bcrypt *(if authentication is implemented)*

### Development Tools

* VS Code
* Git
* GitHub
* npm
* Postman

---

## 🏗️ Application Architecture

```text
User
  ↓
React.js Frontend
  ↓
Axios HTTP Request
  ↓
Node.js + Express.js Backend
  ↓
File Upload / PDF Processing
  ↓
Processed PDF / Converted File
  ↓
Frontend
  ↓
Download File
```

---

## 📂 Project Structure

```text
Convert-PDF-App/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── hooks/
│       ├── assets/
│       ├── App.jsx
│       └── main.jsx
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── output/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── .gitignore
├── README.md
└── package.json
```

---

# ⚙️ Installation & Setup

## 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project directory:

```bash
cd Convert-PDF-App
```

---

# 💻 Frontend Setup

Open the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will normally run on:

```text
http://localhost:5173
```

---

# 🖥️ Backend Setup

Open another terminal.

Go to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Start the backend:

```bash
npm run dev
```

If nodemon is not configured:

```bash
npm start
```

The backend will normally run on:

```text
http://localhost:5000
```

---

# 🔐 Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

If MongoDB or JWT is not used in your project, remove those variables.

Never upload your `.env` file to GitHub.

Add this to `.gitignore`:

```text
node_modules/
.env
uploads/
output/
```

---

# 📦 Backend Dependencies

Example:

```bash
npm install express mongoose multer cors dotenv jsonwebtoken bcryptjs
```

For development:

```bash
npm install --save-dev nodemon
```

---

# 📦 Frontend Dependencies

Example:

```bash
npm install axios react-router-dom
```

---

# 🔌 API Endpoints

## Upload File

```http
POST /api/files/upload
```

Purpose:

Uploads a PDF/document file to the server.

### Request

```text
multipart/form-data
```

Field:

```text
file
```

---

## Convert File

```http
POST /api/pdf/convert
```

Purpose:

Converts the uploaded file into the requested format.

---

## Merge PDFs

```http
POST /api/pdf/merge
```

Purpose:

Combines multiple PDF files into a single PDF.

---

## Split PDF

```http
POST /api/pdf/split
```

Purpose:

Splits a PDF into separate pages/files.

---

## Compress PDF

```http
POST /api/pdf/compress
```

Purpose:

Reduces PDF file size.

---

## Download File

```http
GET /api/files/download/:filename
```

Purpose:

Downloads the processed file.

---

## Delete File

```http
DELETE /api/files/:filename
```

Purpose:

Deletes an uploaded or processed file from the server.

---

# 📤 File Upload Process

The application follows this process:

```text
Select File
     ↓
Frontend Validation
     ↓
Axios Request
     ↓
Express API
     ↓
Multer
     ↓
Temporary Upload Folder
     ↓
PDF Processing
     ↓
Output File
     ↓
Download
```

---

# 🔄 How Conversion Works

1. User selects a file.
2. Frontend validates the file.
3. Axios sends the file to the backend.
4. Express receives the request.
5. Multer handles file upload.
6. Backend processes the document.
7. Converted file is generated.
8. Server returns the result.
9. User downloads the converted file.

---

# 🧩 Important Backend Components

## Express.js

Express is used to create the backend server and REST APIs.

## Multer

Multer is used to handle:

```text
multipart/form-data
```

and upload files from the frontend to the backend.

## Axios

Axios connects the React frontend with the Express backend.

Example:

```javascript
const formData = new FormData();

formData.append("file", selectedFile);

await axios.post(
  "http://localhost:5000/api/files/upload",
  formData
);
```

---

# 🔒 Security

The application should implement:

* File type validation
* File size limits
* Secure file names
* Input validation
* Error handling
* Authentication using JWT if required
* Password hashing using bcrypt if authentication exists
* `.env` for sensitive information
* Protection against unauthorized file access

---

# ⚠️ Error Handling

The backend should return proper HTTP status codes.

Example:

```text
200 → Success
201 → Created
400 → Bad Request
401 → Unauthorized
403 → Forbidden
404 → Not Found
500 → Internal Server Error
```

Example response:

```json
{
  "success": false,
  "message": "Invalid file type"
}
```

---

# 🧪 Testing

API testing can be performed using Postman.

Test cases should include:

* Upload valid PDF
* Upload invalid file
* Upload oversized file
* Convert valid document
* Merge multiple PDFs
* Split PDF
* Compress PDF
* Download converted file
* Delete file
* Test invalid API requests
