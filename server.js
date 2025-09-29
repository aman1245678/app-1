// const http = require("http");

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { "content-type": "text/plain" });
//   res.end("hello world");
// });

// server.listen(3000, () => {
//   console.log("server is running on this http://localhost:3000");
// });

const express = require("express");
const app = express();
app.get("/", (req, res) => {
  res.end("hello world Wows");
});

app.listen(3000, () => {
  console.log(`server is running on http://localhos:3000`);
});
