# User Search Backend API

Mock REST API backend for the User Search application, built with JSON Server.

## 🏗️ Architecture

- **Technology**: JSON Server
- **Port**: 8000
- **Deployment Target**: Render
- **Data**: 1500+ mock user records

## 📊 Data Model

```typescript
interface User {
  id: string;        // Format: BB_XXXXXXXXXX (unique)
  name: string;      // Full name
  items: string[];   // Array of items (2-6 items)
  address: string;   // Full address with street, city, state
  pincode: string;   // 5-digit postal code
}
```

## 🚀 Setup & Installation

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
npm install
```

## 🎯 Running Locally

### Generate Mock Data + Start Server
```bash
npm run dev
```

This will:
1. Generate 1500 user records in `data/db.json`
2. Start JSON Server on port 8000

### Generate Data Only
```bash
npm run generate
```

### Start Server Only
```bash
npm start
```

## 📡 API Endpoints

Base URL: `http://localhost:8000`

### Get All Users
```
GET /users
```

Returns array of all users.

### Get User by ID
```
GET /users/:id
```

### Search/Filter Users
JSON Server supports query parameters:

```
GET /users?name_like=John
GET /users?id=BB_38524128039
GET /users?_page=1&_limit=100
```

## 🔧 Data Generation

The `scripts/generateData.js` script creates realistic mock data:

- **Unique IDs**: Format `BB_XXXXXXXXXX` with guaranteed uniqueness
- **Realistic Names**: 100+ first names, 100+ last names
- **Varied Items**: 2-6 random items per user from 40+ item types
- **Long Addresses**: Full street addresses with optional apartment numbers
- **Valid Pincodes**: 5-digit postal codes

### Customization

To change the number of generated users, edit `scripts/generateData.js`:

```javascript
const users = generateUsers(1500); // Change this number
```

## 🌐 CORS Configuration

JSON Server enables CORS by default, allowing requests from any origin. This is suitable for development and the intended deployment architecture.

## 🚢 Deployment to Render

### Option 1: Using render.yaml (Recommended)

The project includes a `render.yaml` file for automatic deployment:

1. Push this repository to GitHub
2. Create a new Web Service on Render
3. Connect your repository
4. Render will automatically:
   - Install dependencies
   - Generate 1500 user records
   - Start the server on the assigned port

### Option 2: Manual Configuration

1. Create a new Web Service on Render
2. Configure:
   - **Build Command**: `npm install && npm run generate`
   - **Start Command**: `npm start`
   - **Environment Variables**: 
     - `NODE_ENV=production`
     - `PORT` (auto-assigned by Render)

### Important Notes

- The server uses `server.js` which wraps JSON Server for better deployment compatibility
- Data is generated during the build process
- The server binds to `0.0.0.0` to accept connections from Render's proxy
- CORS is enabled for all origins

## 📁 Project Structure

```
user-search-backend/
├── data/
│   └── db.json           # Generated user data
├── scripts/
│   └── generateData.js   # Data generation script
├── package.json
└── README.md
```

## 🧪 Testing the API

### Using curl
```bash
# Get all users
curl http://localhost:8000/users

# Get specific user
curl http://localhost:8000/users/BB_38524128039

# Search by name
curl http://localhost:8000/users?name_like=John
```

### Using Browser
Navigate to `http://localhost:8000/users`

## 🔍 Performance Considerations

- JSON Server loads entire dataset into memory (fast reads)
- Suitable for datasets up to ~10,000 records
- For production with larger datasets, consider:
  - PostgreSQL with full-text search
  - Elasticsearch
  - MongoDB with text indexes

## 📝 Notes

- Data is regenerated each time `npm run generate` is executed
- The `db.json` file should be committed for deployment
- JSON Server provides a full REST API with filtering, pagination, and sorting
- Response times: <50ms for full dataset queries on typical hardware

## 🔗 Related Projects

- Frontend: `user-search-frontend` (React + TypeScript, port 8001)

## 📄 License

MIT
