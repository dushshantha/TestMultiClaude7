# TestMultiClaude7 — Todos REST API

A simple Express + TypeScript REST API for managing todos.

## Requirements

- Node.js 16+
- npm 7+

## Getting Started

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm start
```

The server runs on **http://localhost:3000**.

### Build for production

```bash
npm run build
npm run start:prod
```

### Run tests

```bash
npm test
```

---

## API Endpoints

Base URL: `http://localhost:3000`

| Method   | Path           | Description              | Request Body                                    | Success Response       |
|----------|----------------|--------------------------|-------------------------------------------------|------------------------|
| `GET`    | `/health`      | Health check             | —                                               | `200 { status: "ok" }` |
| `GET`    | `/todos`       | List all todos           | —                                               | `200 Todo[]`           |
| `GET`    | `/todos/:id`   | Get a single todo        | —                                               | `200 Todo`             |
| `POST`   | `/todos`       | Create a todo            | `{ "title": "string" }`                         | `201 Todo`             |
| `PUT`    | `/todos/:id`   | Update a todo            | `{ "title"?: "string", "completed"?: boolean }` | `200 Todo`             |
| `DELETE` | `/todos/:id`   | Delete a todo            | —                                               | `204 No Content`       |

### Todo Object

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Buy groceries",
  "completed": false,
  "createdAt": "2026-03-15T12:00:00.000Z"
}
```

### Error Responses

All errors return JSON in the format `{ "error": "<message>" }`.

| Status | Meaning                       |
|--------|-------------------------------|
| `400`  | Bad request (missing `title`) |
| `404`  | Todo not found                |

---

## Example Usage

```bash
# Create a todo
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries"}'

# List all todos
curl http://localhost:3000/todos

# Get a single todo
curl http://localhost:3000/todos/<id>

# Update a todo
curl -X PUT http://localhost:3000/todos/<id> \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'

# Delete a todo
curl -X DELETE http://localhost:3000/todos/<id>
```
