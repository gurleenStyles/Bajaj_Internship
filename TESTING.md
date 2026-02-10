# API Testing Guide

## Using cURL

### Windows PowerShell

#### Health Check
```powershell
curl.exe -X GET http://localhost:3000/health
```

#### Fibonacci
```powershell
curl.exe -X POST http://localhost:3000/bfhl `
  -H "Content-Type: application/json" `
  -d '{\"fibonacci\": 7}'
```

#### Prime Numbers
```powershell
curl.exe -X POST http://localhost:3000/bfhl `
  -H "Content-Type: application/json" `
  -d '{\"prime\": [2,4,7,9,11]}'
```

#### LCM
```powershell
curl.exe -X POST http://localhost:3000/bfhl `
  -H "Content-Type: application/json" `
  -d '{\"lcm\": [12,18,24]}'
```

#### HCF
```powershell
curl.exe -X POST http://localhost:3000/bfhl `
  -H "Content-Type: application/json" `
  -d '{\"hcf\": [24,36,60]}'
```

#### AI Query
```powershell
curl.exe -X POST http://localhost:3000/bfhl `
  -H "Content-Type: application/json" `
  -d '{\"AI\": \"What is the capital city of Maharashtra?\"}'
```

## Using Postman

1. **Download Postman:** https://www.postman.com/downloads/
2. **Import Collection:** Create a new collection "Bajaj API"

### Test Cases

#### 1. Health Check
- **Method:** GET
- **URL:** `http://localhost:3000/health`
- **Expected:** 200 OK
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in"
}
```

#### 2. Fibonacci
- **Method:** POST
- **URL:** `http://localhost:3000/bfhl`
- **Headers:** `Content-Type: application/json`
- **Body:**
```json
{"fibonacci": 7}
```
- **Expected:** 200 OK
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [0,1,1,2,3,5,8]
}
```

#### 3. Prime Numbers
- **Body:**
```json
{"prime": [2,4,7,9,11]}
```
- **Expected:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [2,7,11]
}
```

#### 4. LCM
- **Body:**
```json
{"lcm": [12,18,24]}
```
- **Expected:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": 72
}
```

#### 5. HCF
- **Body:**
```json
{"hcf": [24,36,60]}
```
- **Expected:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": 12
}
```

#### 6. AI Query
- **Body:**
```json
{"AI": "What is the capital city of Maharashtra?"}
```
- **Expected:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": "Mumbai"
}
```

## Error Test Cases

### Invalid Key
```json
{"invalid": 123}
```
**Expected:** 400 Bad Request
```json
{
  "is_success": false,
  "error": "Invalid operation key. Must be one of: fibonacci, prime, lcm, hcf, AI"
}
```

### Multiple Keys
```json
{"fibonacci": 5, "prime": [1,2,3]}
```
**Expected:** 400 Bad Request
```json
{
  "is_success": false,
  "error": "Request body must contain exactly one operation key"
}
```

### Invalid Fibonacci (Negative)
```json
{"fibonacci": -5}
```
**Expected:** 422 Unprocessable Entity
```json
{
  "is_success": false,
  "error": "Fibonacci input must be non-negative"
}
```

### Invalid Fibonacci (Non-integer)
```json
{"fibonacci": 5.5}
```
**Expected:** 422 Unprocessable Entity
```json
{
  "is_success": false,
  "error": "Fibonacci input must be an integer"
}
```

### Invalid Array (Not an array)
```json
{"prime": 123}
```
**Expected:** 422 Unprocessable Entity
```json
{
  "is_success": false,
  "error": "Input must be an array"
}
```

### Invalid Array (Non-integer element)
```json
{"prime": [1,2.5,3]}
```
**Expected:** 422 Unprocessable Entity
```json
{
  "is_success": false,
  "error": "All array elements must be integers (invalid at index 1)"
}
```

### Empty AI Question
```json
{"AI": ""}
```
**Expected:** 422 Unprocessable Entity
```json
{
  "is_success": false,
  "error": "AI question cannot be empty"
}
```

### Invalid Endpoint
**URL:** `http://localhost:3000/invalid`
**Expected:** 404 Not Found
```json
{
  "is_success": false,
  "error": "Endpoint not found"
}
```

## Boundary Test Cases

### Large Fibonacci
```json
{"fibonacci": 50}
```
**Expected:** Valid response with 50 terms

### Single Element Array
```json
{"prime": [7]}
```
**Expected:** Valid response `[7]`

### Array with Zeros
```json
{"lcm": [0,5,10]}
```
**Expected:** Valid response `0`

### Large Numbers
```json
{"hcf": [1000000, 2000000, 3000000]}
```
**Expected:** Valid response `1000000`

### Long AI Question
```json
{"AI": "What is the most populous city in the state of Maharashtra in India?"}
```
**Expected:** Valid response with short answer

## Performance Testing

### Concurrent Requests
Use Apache Bench (ab) or similar tool:
```bash
ab -n 100 -c 10 -T "application/json" -p data.json http://localhost:3000/bfhl
```

Where `data.json` contains:
```json
{"fibonacci": 10}
```

## Security Testing

### SQL Injection Attempt
```json
{"AI": "'; DROP TABLE users; --"}
```
**Expected:** Safe handling, no crash

### XSS Attempt
```json
{"AI": "<script>alert('xss')</script>"}
```
**Expected:** Safe handling, properly escaped

### Oversized Payload
Payload > 1MB should be rejected

### Invalid JSON
```
{fibonacci: 5}
```
**Expected:** 400 Bad Request with proper error message
