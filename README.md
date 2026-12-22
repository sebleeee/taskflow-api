
# TaskFlow API

## Description
TaskFlow API is a Node.js HTTP server built using the native HTTP module.

## Technologies
- Node.js
- JavaScript ES Modules
- HTTP
- Fetch API

## Requirements
- Node.js version 26.15.0 or later

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project:

```bash
cd taskflow-api
```

## Running the Server

Start the server:

```bash
npm start
```

Run in development mode:

```bash
npm run dev
```

The server runs at:

http://localhost:3000

## API Routes

| Method | Endpoint | Status |
|---|---|---|
| GET | / | 200 |
| GET | /health | 200 |
| GET | Unknown routes | 404 |

## Fetch Script

Run the fetch script:

```bash
node week1/Lab/fetch-todos.js
```
Alternatively, run `npm run fetch:todos`.

## Project Structure

```text
taskflow-api/
├── src/
│   └── server.js
├── week1/
│   └── Lab/
│       ├── fetch-todos.js
│       └── week1-network.md
├── package.json
└── README.md
```

## Author
Seble Sisay
