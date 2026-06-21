const fs = require("fs");
const path = require("path");
const { getSystemInfo, getEnvVariables } = require("./systemInfo");

const reportsDir = path.join(__dirname, "reports");
const reportPath = path.join(reportsDir, "system-report.json");

function generateReport() {
  try {
    const report = {
      timestamp: new Date().toISOString(),
      systemInfo: getSystemInfo(),
      environmentVariables: getEnvVariables(),
    };

    const jsonData = JSON.stringify(report, null, 2);
    fs.writeFileSync(reportPath, jsonData);

    return { success: true, message: "Report generated at: " + reportPath };
  } catch (error) {
    return { success: false, message: "Report generation failed: " + error.message };
  }
}

module.exports = { generateReport };