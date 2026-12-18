# NordicRent API v2

## Project Description

NordicRent API v2 is a REST API for an equipment rental system. It manages rental equipment, bookings and equipment reports using both relational and document-based databases.

The project is an extension of an earlier NordicRent project that used MySQL. Version 2 introduces a new API structure, additional functionality and API documentation using Swagger.

### Project Structure and Layers

| Layer | Files | What does it do? |
|---|---|---|
| Database | mysql.js, mongodb.js | Handles connections to the MySQL and MongoDB databases. |
| Middleware | asyncRoute.js, errorHandler.js | Handles asynchronous errors and centralizes API error responses. |
| Validation | equipment.js, booking.js, reports.js | Validates incoming request data before it is processed. |
| Repository | EquipmentRepository.js, BookingRepository.js, LookupRepository.js, ReportRepository.js | Handles database queries and data access for equipment, bookings, lookups and reports. |
| Services | EquipmentService.js, BookingService.js, LookupService.js, ReportService.js | Contains business logic and coordinates operations between routes and repositories. |
| Routes | equipment.routes.js, booking.routes.js, lookup.routes.js, report.routes.js | Defines API endpoints and handles incoming requests. |
| API Documentation | openapi.yaml | Documents the API using the OpenAPI specification. |
| Frontend | Frontend files in public/ | Contains the frontend files served by the Express application. |
| Configuration | .env, .gitignore | Stores local environment variables and specifies which files Git should ignore. |
| Application | app.js | Creates and configures the Express application, registers middleware and mounts API routes. |
| Server | server.js | Connects to the databases and starts the HTTP server. |
| Project Configuration | package.json | Contains project metadata, dependencies and npm scripts. |
| Manual Testing | MANUAL_CHECKS.md | Documents manual API tests and their results. |
| Future Improvements | FUTURE_IMPROVEMENT.md | Describes possible improvements that are not yet implemented. |
| Documentation | README.md | Provides an overview of the project and setup instructions. |


#### Technologies and Requirements

The project uses the following technologies and tools:

| Technology / Tool | Purpose |
|---|---|
| Node.js | JavaScript runtime used to run the backend application. |
| npm | Package manager used to install project dependencies. |
| Express.js | Framework used to build the REST API. |
| MySQL | Relational database used to store equipment, bookings and related data. |
| MongoDB | Document database used to store equipment reports. |
| Postman | Used to manually test API endpoints. |
| Swagger UI | Used to explore and test the API documentation. |
| Visual Studio Code | Recommended code editor. |

#### Prerequisites

Before running the project, make sure you have installed:

- Node.js and npm
- MySQL Server
- MongoDB Server
- Postman (for API testing)

You also need access to a MySQL database and a running MongoDB instance.

## Installation and Setup

### 1. Option A: Clone the repository

Clone the project from GitHub:

```bash
git clone https://github.com/dbeslija/Slutprojekt_NordicRent_API.git
```

Navigate to the project folder:

```bash
cd Slutprojekt_NordicRent_API
```

### 1. Option B: Open the project from a local ZIP file


- Locate the downloaded ZIP file on your computer.
- Extract the ZIP file.
- Open Visual Studio Code.
- Select **File → Open Folder**.
- Navigate to the extracted `Slutprojekt_NordicRent_API` folder and open it.

## Installation of Required Software

Before running NordicRent API v2, install the required software for your operating system.

### 1. Node.js and npm

Node.js is required to run the backend application. npm is included with Node.js and is used to install project dependencies.

Download the latest LTS version:

https://nodejs.org/en/download

| Operating System | Installation |
|---|---|
| Windows | Download and run the Windows Installer (.msi). Follow the installation instructions. |
| macOS | Download and run the macOS Installer (.pkg). |
| Linux | Follow the installation instructions for your Linux distribution. |

Verify the installation by opening a terminal and running:

```bash
node -v
npm -v
```

### 2. MySQL Server

MySQL is the relational database used to store equipment, bookings and related data.

Download MySQL Community Server:

https://dev.mysql.com/downloads/mysql/

| Operating System | Installation |
|---|---|
| Windows | Use the MySQL Installer or the official Windows installation package. |
| macOS | Download and run the macOS installer package. |
| Linux | Follow the official installation instructions for your Linux distribution. |

Make sure the MySQL server is running before starting the API.

### 3. MongoDB Community Server

MongoDB is the document database used to store equipment reports.

Download MongoDB Community Server:

https://www.mongodb.com/try/download/community

Installation instructions for each operating system:

https://www.mongodb.com/docs/manual/administration/install-community/

| Operating System | Installation |
|---|---|
| Windows | Download and run the Windows installer. |
| macOS | Follow the official macOS installation instructions. |
| Linux | Select your Linux distribution and follow the official installation instructions. |

Make sure the MongoDB server is running before starting the API.

### 4. Visual Studio Code

Visual Studio Code is the recommended code editor for working with the project.

Download:

https://code.visualstudio.com/

Install the version for your operating system.

### 5. Postman

Postman is used to manually test the API endpoints.

Download:

https://www.postman.com/downloads/

Install the version for your operating system.

## Environment Variables

The application uses environment variables to configure database connections and the server.

Create a `.env` file in the project root with the required configuration.

| Variable | Description |
|---|---|
| PORT | Port used by the Express server. |
| DB_HOST | MySQL server address. |
| DB_PORT | MySQL server port. |
| DB_NAME | MySQL database name. |
| DB_USER | MySQL application username. |
| DB_PASSWORD | MySQL application password. |
| MONGODB_URI | MongoDB connection string, if this is the variable name used in the application. |

Do not commit the `.env` file to GitHub. It contains local configuration and database credentials.

The `.env.example` file provides an example of the required environment variables without exposing actual credentials.

## API Routes

The API provides 15 endpoints for managing equipment, bookings, lookups and equipment reports.

Base URL:

```text
http://localhost:3007
```

### Available Endpoints

| # | Method | Endpoint | Description |
|---:|---|---|---|
| 1 | GET | `/api/health` | Checks the API status. |
| 2 | GET | `/api/categories` | Retrieves available equipment categories. |
| 3 | GET | `/api/depots` | Retrieves available depots. |
| 4 | GET | `/api/equipment` | Retrieves all equipment, with optional filters and sorting. |
| 5 | POST | `/api/equipment` | Creates new equipment. |
| 6 | GET | `/api/equipment/{id}` | Retrieves equipment by ID. |
| 7 | PUT | `/api/equipment/{id}` | Replaces an existing equipment record. |
| 8 | PATCH | `/api/equipment/{id}` | Updates selected equipment fields. |
| 9 | DELETE | `/api/equipment/{id}` | Deletes equipment by ID. |
| 10 | GET | `/api/bookings` | Retrieves all bookings. |
| 11 | POST | `/api/bookings` | Creates a new booking. |
| 12 | GET | `/api/bookings/{id}` | Retrieves a booking by ID. |
| 13 | PATCH | `/api/bookings/{id}/status` | Updates the status of a booking. |
| 14 | POST | `/api/reports` | Creates an equipment report. |
| 15 | GET | `/api/reports/equipment/{id}` | Retrieves reports for specific equipment. |

### HTTP Status Codes

The API uses standard HTTP status codes:

| Status Code | Meaning |
|---|---|
| 200 | OK – The request was successful. |
| 201 | Created – A resource was created. |
| 204 | No Content – The request was successful, with no response body. |
| 400 | Bad Request – Invalid request data. |
| 404 | Not Found – The requested resource does not exist. |
| 409 | Conflict – A database conflict occurred. |
| 415 | Unsupported Media Type – The request uses an unsupported content type. |
| 500 | Internal Server Error – An unexpected server error occurred. |

## API Documentation – Swagger

The API is documented using OpenAPI 3.x.

Swagger UI provides an interactive overview of all API endpoints, including request parameters, request bodies and possible responses.

Open Swagger UI in your browser:

```text
http://localhost:3007/api-docs
```

## Testing with Postman

The API can also be tested manually using Postman.

The project includes a Postman Collection and a Postman Environment.

The environment uses the following base URL:

```text
http://localhost:3007
```

Import both JSON files into Postman and select the NordicRent environment before testing the endpoints.

Manual test cases and their results are documented in `MANUAL_CHECKS.md`.