const fs = require("fs");
const path = require("path");

const logFilePath = path.join(__dirname, "logs", "activity.log");

function log(type, message) {
  try {
    const timestamp = new Date().toLocaleString();
    const line = "[" + timestamp + "] [" + type + "] " + message + "\n";
    fs.appendFileSync(logFilePath, line);
  } catch (error) {
    console.log("[ERROR] Could not write to log file: " + error.message);
  }
}

module.exports = { log };