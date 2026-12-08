# NordicRent API – Starting Point

## 1. Existing project

The project is based on an existing NordicRent MySQL project.

The project uses:
- Node.js
- Express
- MySQL
- MongoDB

## 2. Database connections

Both database connections have been tested successfully.

- MySQL connection: successful
- MongoDB connection: successful

The Express server starts on port 3007.

## 3. Existing API routes

The existing API routes are defined directly in server.js.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/equipment | Get equipment |
| POST | /api/equipment | Create equipment |
| PUT | /api/equipment/:id | Update equipment |
| DELETE | /api/equipment/:id | Delete equipment |
| POST | /api/bookings | Create booking |
| POST | /api/reports | Create report |
| GET | /api/reports/equipment/:id | Get equipment report |

## 4. Existing project structure

The project currently contains:
- server.js
- validation.js
- connections/
- database/
- mongodb/
- README.md
- erdiagram.md
- database_tests.md

## 5. Current architecture

The existing API routes and their logic are mainly located in server.js.

The project will be reviewed and refactored as part of the API final project.