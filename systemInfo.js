const os = require("os");

function getSystemInfo() {
  let info = {};

  try {
    info.platform = os.platform();
    info.osType = os.type();
    info.release = os.release();
    info.hostname = os.hostname();
    info.architecture = os.arch();
    info.cpuModel = os.cpus()[0] ? os.cpus()[0].model : "N/A";
    info.cpuCores = os.cpus().length;
    info.totalMemoryMB = (os.totalmem() / (1024 * 1024)).toFixed(2);
    info.freeMemoryMB = (os.freemem() / (1024 * 1024)).toFixed(2);
    info.usedMemoryPercent = (((os.totalmem() - os.freemem()) / os.totalmem()) * 100).toFixed(2) + "%";
    info.homeDirectory = os.homedir();
    info.uptimeMinutes = (os.uptime() / 60).toFixed(2);
    info.nodeVersion = process.version;
    info.processId = process.pid;
    info.currentWorkingDir = process.cwd();
  } catch (error) {
    info.error = "Some system info could not be collected: " + error.message;
  }

  return info;
}

function getEnvVariables() {
  const selectedKeys = ["PATH", "HOME", "USER", "OS", "USERNAME", "SHELL"];
  let envData = {};

  selectedKeys.forEach((key) => {
    envData[key] = process.env[key] || "Not Set";
  });

  return envData;
}

module.exports = { getSystemInfo, getEnvVariables };