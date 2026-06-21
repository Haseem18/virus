const readline = require("readline");
const { getSystemInfo, getEnvVariables } = require("./systemInfo");
const { createFile, readFile, updateFile, deleteFile, setWorkspace, getWorkspace, getMetadata, listFiles, renameFile, scanFolder, searchFiles } = require("./fileManager");
const { generateReport } = require("./reportGenerator");
const { log } = require("./logger");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function printHeading(title) {
  console.log("\n" + "=".repeat(40));
  console.log(title);
  console.log("=".repeat(40));
}

function printResult(result) {
  const type = result.success ? "INFO" : "ERROR";
  console.log("[" + type + "] " + result.message);
  log(type, result.message);
}

function printTable(data) {
  const keys = Object.keys(data);
  const keyWidth = Math.max(...keys.map((k) => k.length)) + 2;
  const valWidth = Math.max(...keys.map((k) => String(data[k]).length)) + 2;
  const border = "+" + "-".repeat(keyWidth) + "+" + "-".repeat(valWidth) + "+";

  console.log(border);
  keys.forEach((key) => {
    const keyCell = " " + key.padEnd(keyWidth - 1);
    const valCell = " " + String(data[key]).padEnd(valWidth - 1);
    console.log("|" + keyCell + "|" + valCell + "|");
  });
  console.log(border);
}

function printSystemInfo() {
  printHeading("SYSTEM INFORMATION");
  const info = getSystemInfo();
  printTable(info);
}

function printEnvVariables() {
  printHeading("ENVIRONMENT VARIABLES");
  const env = getEnvVariables();
  printTable(env);
}

function showMenu() {
  printHeading("SYSTEM TOOL");
  console.log("Current workspace: " + getWorkspace());
  console.log("1. System Information");
  console.log("2. Environment Variables");
  console.log("3. Create File");
  console.log("4. Read File");
  console.log("5. Update File");
  console.log("6. Delete File");
  console.log("7. Generate JSON Report");
  console.log("8. Change Workspace");
  console.log("9. View File Metadata");
  console.log("10. List Files");
  console.log("11. Rename File");
  console.log("12. Scan Folder (Recursive)");
  console.log("13. Search Files");
  console.log("14. Exit");

  rl.question("\nEnter your choice: ", handleChoice);
}

function handleChoice(choice) {
  switch (choice.trim()) {
    case "1":
      printSystemInfo();
      showMenu();
      break;

    case "2":
      printEnvVariables();
      showMenu();
      break;

    case "3":
      rl.question("Enter file name: ", (fileName) => {
        console.log("Enter content (type END on a new line to finish):");
        let lines = [];

        const lineListener = (line) => {
          if (line.trim() === "END") {
            rl.removeListener("line", lineListener);
            const result = createFile(fileName, lines.join("\n"));
            printResult(result);
            showMenu();
          } else {
            lines.push(line);
          }
        };

        rl.on("line", lineListener);
      });
      break;

    case "4":
      rl.question("Enter file name: ", (fileName) => {
        const result = readFile(fileName);
        printResult(result);
        if (result.success) {
          console.log("Content:\n" + result.content);
        }
        showMenu();
      });
      break;

    case "5":
      rl.question("Enter file name: ", (fileName) => {
        console.log("Enter new content (type END on a new line to finish):");
        let lines = [];

        const lineListener = (line) => {
          if (line.trim() === "END") {
            rl.removeListener("line", lineListener);
            const result = updateFile(fileName, lines.join("\n"));
            printResult(result);
            showMenu();
          } else {
            lines.push(line);
          }
        };

        rl.on("line", lineListener);
      });
      break;

    case "6":
      rl.question("Enter file name: ", (fileName) => {
        const result = deleteFile(fileName);
        printResult(result);
        showMenu();
      });
      break;

    case "7":
      const reportResult = generateReport();
      printResult(reportResult);
      showMenu();
      break;

    case "8":
      rl.question("Enter full folder path for workspace: ", (newPath) => {
        const result = setWorkspace(newPath.trim());
        printResult(result);
        showMenu();
      });
      break;

    case "9":
      rl.question("Enter file name: ", (fileName) => {
        const result = getMetadata(fileName);
        printResult(result);
        if (result.success) {
          const m = result.metadata;
          console.log("File Name".padEnd(15) + ": " + m.fileName);
          console.log("Size (KB)".padEnd(15) + ": " + m.sizeKB);
          console.log("Extension".padEnd(15) + ": " + m.extension);
          console.log("Created".padEnd(15) + ": " + m.createdAt);
          console.log("Modified".padEnd(15) + ": " + m.modifiedAt);
          console.log("Path".padEnd(15) + ": " + m.absolutePath);
        }
        showMenu();
      });
      break;

    case "10":
      const listResult = listFiles();
      printResult(listResult);
      if (listResult.success) {
        listResult.files.forEach((file, index) => {
          console.log((index + 1) + ". " + file);
        });
      }
      showMenu();
      break;

    case "11":
      rl.question("Enter current file name: ", (oldName) => {
        rl.question("Enter new file name: ", (newName) => {
          const result = renameFile(oldName, newName);
          printResult(result);
          showMenu();
        });
      });
      break;

    case "12":
      printHeading("WORKSPACE TREE");
      const tree = scanFolder();
      if (tree.length === 0) {
        console.log("Workspace is empty");
      } else {
        tree.forEach((line) => console.log(line));
      }
      showMenu();
      break;

    case "13":
      rl.question("Enter search keyword (name or extension): ", (keyword) => {
        const result = searchFiles(keyword);
        console.log("[INFO] " + result.message);
        log("INFO", result.message);
        result.matches.forEach((match) => console.log(match.trim()));
        showMenu();
      });
      break;

    case "14":
      console.log("Exiting... Goodbye!");
      rl.close();
      break;

    default:
      console.log("[ERROR] Invalid choice. Please try again.");
      showMenu();
  }
}

showMenu();