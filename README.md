# Customer Management API (Backend)

A RESTful API built with Node.js, Express, and MongoDB for managing Customers and Memberships.

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS

---

##  Project Structure

```
backend/
│── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── server.js
|   └── seed.js
│── .env
│── package.json
│── README.md
```

---
### Install dependencies
```bash
npm install
```

###  Create .env file

```
PORT=
MONGODB_URL=
FRONTEND_URL
```

###  Run the server

```bash
npm run dev
```

Server runs at:
```
http://localhost:9999
```
---

## API Endpoints

### Customers

| Method | Endpoint | Description |
|--------|----------|------------|
| GET | /api/customers | Get all customers |
| GET | /api/customers/:id | Get single customer |
| POST | /api/customers | Create customer |
| PUT | /api/customers/:id | Update customer |
| DELETE | /api/customers/:id | Delete customer |

---

## Error Response Format

```json
{
  "success": false,
  "message": "Email already exists"
}
```

---

## Success Response Format

```json
{
  "success": true,
  "data": { }
}
```

---

##  Features

- CRUD operations
- Membership reference using ObjectId
- Duplicate email validation
- Centralized error handling
- Clean architecture

---
