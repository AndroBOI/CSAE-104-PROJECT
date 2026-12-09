const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ message: "Hello from Node" }));
});

server.listen(3001, () => console.log("http://localhost:3001"));
