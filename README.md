# Bajaj REST API

A robust REST API implementation with mathematical operations and AI integration.

## Features

- ✅ Fibonacci sequence generation
- ✅ Prime number filtering
- ✅ LCM (Least Common Multiple) calculation
- ✅ HCF/GCD (Highest Common Factor) calculation
- ✅ AI-powered question answering (Google Gemini)
- ✅ Health check endpoint
- ✅ Comprehensive input validation
- ✅ Proper error handling
- ✅ Security best practices

## API Endpoints

### POST /bfhl
Processes mathematical operations and AI queries.

**Request Body:** Exactly one of the following keys
```json
{ "fibonacci": 7 }
{ "prime": [2,4,7,9,11] }
{ "lcm": [12,18,24] }
{ "hcf": [24,36,60] }
{ "AI": "What is the capital city of Maharashtra?" }
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [0,1,1,2,3,5,8]
}
```

### GET /health
Returns API health status.

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in"
}
```

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory:
```env
PORT=3000
OFFICIAL_EMAIL=your.email@chitkara.edu.in
GEMINI_API_KEY=your_gemini_api_key_here
```

### 3. Get Google Gemini API Key
1. Visit https://aistudio.google.com
2. Sign in with your Google account
3. Click "Get API Key"
4. Create API key in a new or existing project
5. Copy the key and add it to `.env`

### 4. Run the Application

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The API will be available at `http://localhost:3000`

## Testing

### Using cURL

**Test Fibonacci:**
```bash
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d "{\"fibonacci\": 7}"
```

**Test Prime:**
```bash
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d "{\"prime\": [2,4,7,9,11]}"
```

**Test LCM:**
```bash
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d "{\"lcm\": [12,18,24]}"
```

**Test HCF:**
```bash
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d "{\"hcf\": [24,36,60]}"
```

**Test AI:**
```bash
curl -X POST http://localhost:3000/bfhl -H "Content-Type: application/json" -d "{\"AI\": \"What is the capital city of Maharashtra?\"}"
```

**Test Health:**
```bash
curl http://localhost:3000/health
```

## Deployment

### Vercel
1. Push code to GitHub
2. Visit https://vercel.com
3. Import repository
4. Add environment variables in project settings
5. Deploy

### Railway
1. Push code to GitHub
2. Visit https://railway.app
3. New Project → Deploy from GitHub
4. Select repository
5. Add environment variables
6. Deploy

### Render
1. Push code to GitHub
2. Visit https://render.com
3. New Web Service → Connect repository
4. Set build command: `npm install`
5. Set start command: `npm start`
6. Add environment variables
7. Deploy

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `400` - Bad Request (invalid input)
- `422` - Unprocessable Entity (validation error)
- `500` - Internal Server Error

All errors return:
```json
{
  "is_success": false,
  "error": "Error description"
}
```

## Project Structure

```
bajaj/
├── src/
│   ├── index.js           # Main application entry
│   ├── routes/            # API route handlers
│   ├── controllers/       # Business logic
│   ├── services/          # Mathematical and AI services
│   ├── middleware/        # Validation and error handling
│   └── utils/             # Helper functions
├── .env.example           # Environment template
├── .gitignore
├── package.json
└── README.md
```

## Security Features

- Input validation and sanitization
- Rate limiting ready
- Environment variable protection
- Secure headers
- Error message sanitization

## License

ISC
