// console.log("Directory:", __dirname);
// console.log(__filename);
// console.log(process.version);
// console.log(Buffer.from("age25"));
// const fs = require('fs');
// fs.writeFileSync('hello.js','hello from node.js')
// const data = fs.readFileSync('hello.txt','utf8')
// console.log(data);
// const path = require('path');
// console.log(path.basename(__filename));
// console.log(path.dirname(__filename));
// console.log(path.extname(__filename));
// console.log(path.join(__dirname,'folder','file.txt'));
// const os = require('os');
// console.log('OS:', os.type());
// console.log('Platform:', os.platform());
// console.log('CPU cores:', os.cpus().length);
// console.log('Free memory:', os.freemem());
// console.log('Total memory:', os.totalmem());
// const http = require("http");

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { "content-Type": "text/plain" });
//   res.end("hello world from node.js server");
// });
// server.listen(3000, () => {
//   console.log("Server is Running at http://localhost:3000");
// });

// const url = require("url");
// const Querystring = require("querystring");

// const address = "http://localhost:3000/page?name=Aman&age=25";
// const parsedUrl = url.parse(address);
// console.log(parsedUrl.hostname);
// console.log(parsedUrl.query);

// const params = Querystring.parse(parsedUrl.query);
// console.log(params.name);
// console.log(params.age);

// const eventEmmiter = require('events');
// const emitter = new eventEmmiter();

// emitter.on('greet',(name)=>{
//     console.log(`Hello,${name}!`);

// })
// emitter.emit('greet','Aman')

const fs = require("fs");

// const readable = fs.createReadStream("bigfile.txt"); // large file
// const writable = fs.createWriteStream("copy.txt");

// readable.pipe(writable); // copies file in chunks
// PORT = 5000;
// console.log(process.env.PORT); // 5000

try {
  throw new Error("somthing went wrong");
} catch (error) {
  console.log("Error:", error.message);
}

fs.readFile("hello.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Error:", err.message);
    return;
  }
  console.log(data);
  
});
