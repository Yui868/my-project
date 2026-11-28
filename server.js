const http = require("node:http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end("<h1>Hello, GitHub!</h1>");
});

server.listen(3000, () => {
  console.log("网站已启动：http://localhost:3000");
});