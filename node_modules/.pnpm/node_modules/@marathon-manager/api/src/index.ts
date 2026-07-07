import "dotenv/config";

console.log("INDEX DATABASE_URL =", process.env.DATABASE_URL);

console.log("APP.TS LOADED");
console.log("==================================");
console.log("RUNNING NEW API");
console.log("==================================");

import "./server.js";