
import http from "node:http";

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  const pathname = new URL(req.url, `http://${req.headers.host}`).pathname;

  if (req.method === "GET" && pathname === "/") {
    res.writeHead(200);
    res.end(JSON.stringify({
      message: "Welcome to TaskFlow API",
      status: "running"
    }));
  } else if (req.method === "GET" && pathname === "/health") {
    res.writeHead(200);
    res.end(JSON.stringify({
      status: "ok"
    }));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({
      message: "Route not found"
    }));
  }
});

server.listen(PORT, () => {
  console.log(`TaskFlow API is running at http://localhost:${PORT}`);
});

