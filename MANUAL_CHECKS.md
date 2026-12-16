# MANUAL_CHECKS.md

## Manual verification – NordicRent API v2

Base URL: `http://localhost:3007`

Tests were performed manually using Postman and the Swagger UI.

### 1. Create equipment – POST

- Endpoint: `POST /api/equipment`
- Expected status: `201 Created`
- Actual status: `201 Created`
- Result: Equipment was created successfully.
- Created equipment ID: `30`

### 2. Get equipment – GET

- Endpoint: `GET /api/equipment/28`
- Expected status: `200 OK`
- Actual status: `200 OK`
- Result: The created equipment was returned with its equipment details.

### 3. Full update – PUT

- Endpoint: `PUT /api/equipment/{id}`
- Expected status: `200 OK`
- Actual status: `200 OK`
- Result: The equipment was updated and the updated object was returned.

### 4. Partial update – PATCH

- Endpoint: `PATCH /api/equipment/{id}`
- Expected status: `200 OK`
- Actual status: `200 OK`
- Result: The selected field was updated and the updated object was returned.

### 5. Delete equipment – DELETE

- Endpoint: `DELETE /api/equipment/{id}`
- Expected status: `204 No Content`
- Actual status: `204 No Content`
- Result: Equipment was deleted successfully. No response body was returned.

### 6. Database conflict – 409

- Endpoint: `POST /api/equipment`
- Operation: `Post duplicate equipent`
- Expected status: `409 Conflict`
- Actual status: `409 Conflict`
- Result: The database conflict was handled and a conflict response was returned.

### 7. Invalid ID

- Endpoint: `GET /api/equipment/abc`
- Expected status: `400 Bad Request`
- Actual status: `400 Bad Request`
- Result: The API rejected the invalid equipment ID.

### 8. Swagger UI

- URL: `http://localhost:3007/api-docs`
- Result: `200 OK`
- Verification: `Opened the Swagger UI URL in Postman and verified that the server responds with HTTP 200 OK.`
`Swagger UI loads successfully and displays the 15 documented endpoints.`