// cPanel "Setup Node.js App" startup entry point for Next.js standalone build.
const fs = require("node:fs");
const path = require("node:path");

require("dotenv").config();

const direct = path.join(__dirname, ".next", "standalone", "server.js");
const nested = path.join(
  __dirname,
  ".next",
  "standalone",
  path.basename(__dirname),
  "server.js",
);

const entry = fs.existsSync(direct) ? direct : nested;
require(entry);
