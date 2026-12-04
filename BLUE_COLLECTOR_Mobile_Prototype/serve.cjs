const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");

const files = {
  "index.html": "text/html; charset=utf-8",
  "style.css": "text/css; charset=utf-8",
  "mobile.css": "text/css; charset=utf-8",
  "game.js": "text/javascript; charset=utf-8",
  "mobile.js": "text/javascript; charset=utf-8",
  "blue-collector-bgm-original.wav": "audio/wav",
};

http.createServer((request, response) => {
  const route = request.url.split("?")[0];
  const filename = route === "/" ? "index.html" : route.slice(1);
  if (!Object.hasOwn(files, filename)) {
    response.writeHead(404).end();
    return;
  }
  fs.readFile(path.join(__dirname, filename), (error, file) => {
    if (error) {
      response.writeHead(500).end();
      return;
    }
    response.writeHead(200, { "Content-Type": files[filename], "Cache-Control": "no-store" });
    response.end(file);
  });
}).listen(8080, "0.0.0.0", () => {
  console.log("Local: http://localhost:8080/");
  for (const list of Object.values(os.networkInterfaces())) {
    for (const address of list) {
      if (address.family === "IPv4" && !address.internal) console.log("LAN: http://" + address.address + ":8080/");
    }
  }
});
