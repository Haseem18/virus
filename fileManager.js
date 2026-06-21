const fs = require("fs");
const path = require("path");

let workspaceDir = path.join(__dirname, "workspace");

function setWorkspace(newPath) {
  if (!fs.existsSync(newPath)) {
    return { success: false, message: "Path does not exist: " + newPath };
  }
  if (!fs.statSync(newPath).isDirectory()) {
    return { success: false, message: "Path is not a folder: " + newPath };
  }
  workspaceDir = newPath;
  return { success: true, message: "Workspace set to: " + newPath };
}

function getWorkspace() {
  return workspaceDir;
}

function getFilePath(fileName) {
  return path.join(workspaceDir, fileName);
}

function createFile(fileName, content) {
  try {
    const filePath = getFilePath(fileName);

    if (fs.existsSync(filePath)) {
      return { success: false, message: "File already exists: " + fileName };
    }

    fs.writeFileSync(filePath, content || "");
    return { success: true, message: "File created: " + fileName };
  } catch (error) {
    return { success: false, message: "Create failed: " + error.message };
  }
}

const binaryExtensions = [".docx", ".pdf", ".png", ".jpg", ".jpeg", ".exe", ".zip", ".xlsx", ".pptx", ".mp3", ".mp4"];

function readFile(fileName) {
  try {
    const filePath = getFilePath(fileName);

    if (!fs.existsSync(filePath)) {
      return { success: false, message: "File not found: " + fileName };
    }

    const ext = path.extname(fileName).toLowerCase();
    if (binaryExtensions.includes(ext)) {
      return { success: false, message: "Cannot display binary file (" + ext + "). This tool only reads text files." };
    }

    const data = fs.readFileSync(filePath, "utf-8");

    if (data.length === 0) {
      return { success: true, message: "File is empty", content: "" };
    }

    return { success: true, message: "File read successfully", content: data };
  } catch (error) {
    return { success: false, message: "Read failed: " + error.message };
  }
}

function updateFile(fileName, newContent) {
  try {
    const filePath = getFilePath(fileName);

    if (!fs.existsSync(filePath)) {
      return { success: false, message: "Cannot update, file not found: " + fileName };
    }

    fs.writeFileSync(filePath, newContent);
    return { success: true, message: "File updated: " + fileName };
  } catch (error) {
    return { success: false, message: "Update failed: " + error.message };
  }
}

function deleteFile(fileName) {
  try {
    const filePath = getFilePath(fileName);

    if (!fs.existsSync(filePath)) {
      return { success: false, message: "Cannot delete, file not found: " + fileName };
    }

    fs.unlinkSync(filePath);
    return { success: true, message: "File deleted: " + fileName };
  } catch (error) {
    return { success: false, message: "Delete failed: " + error.message };
  }
}

function getMetadata(fileName) {
  try {
    const filePath = getFilePath(fileName);

    if (!fs.existsSync(filePath)) {
      return { success: false, message: "File not found: " + fileName };
    }

    const stats = fs.statSync(filePath);

    const metadata = {
      fileName: fileName,
      sizeKB: (stats.size / 1024).toFixed(2),
      extension: path.extname(fileName) || "No extension",
      createdAt: stats.birthtime.toLocaleString(),
      modifiedAt: stats.mtime.toLocaleString(),
      absolutePath: filePath,
    };

    return { success: true, message: "Metadata fetched", metadata: metadata };
  } catch (error) {
    return { success: false, message: "Metadata fetch failed: " + error.message };
  }
}

function listFiles() {
  try {
    const items = fs.readdirSync(workspaceDir);

    if (items.length === 0) {
      return { success: true, message: "Workspace is empty", files: [] };
    }

    const files = items.filter((item) => {
      const itemPath = path.join(workspaceDir, item);
      return fs.statSync(itemPath).isFile();
    });

    return { success: true, message: files.length + " file(s) found", files: files };
  } catch (error) {
    return { success: false, message: "List failed: " + error.message };
  }
}

function renameFile(oldName, newName) {
  try {
    const oldPath = getFilePath(oldName);
    const newPath = getFilePath(newName);

    if (!fs.existsSync(oldPath)) {
      return { success: false, message: "Cannot rename, file not found: " + oldName };
    }
    if (fs.existsSync(newPath)) {
      return { success: false, message: "A file already exists with name: " + newName };
    }

    fs.renameSync(oldPath, newPath);
    return { success: true, message: "Renamed " + oldName + " to " + newName };
  } catch (error) {
    return { success: false, message: "Rename failed: " + error.message };
  }
}

function scanFolder(currentDir = workspaceDir, depth = 0) {
  let result = [];

  try {
    const items = fs.readdirSync(currentDir);

    items.forEach((item) => {
      const itemPath = path.join(currentDir, item);
      const stats = fs.statSync(itemPath);
      const indent = "  ".repeat(depth);

      if (stats.isDirectory()) {
        result.push(indent + "[DIR] " + item);
        result = result.concat(scanFolder(itemPath, depth + 1));
      } else {
        result.push(indent + "- " + item);
      }
    });

    return result;
  } catch (error) {
    return ["Scan failed: " + error.message];
  }
}

function searchFiles(keyword) {
  try {
    const allItems = scanFolder();
    const matches = allItems.filter((line) => {
      const cleanLine = line.replace(/^\s*(\[DIR\]\s|-\s)/, "");
      return cleanLine.toLowerCase().includes(keyword.toLowerCase());
    });

    return { success: true, message: matches.length + " match(es) found", matches: matches };
  } catch (error) {
    return { success: false, message: "Search failed: " + error.message };
  }
}

module.exports = { createFile, readFile, updateFile, deleteFile, setWorkspace, getWorkspace, getMetadata, listFiles, renameFile, scanFolder, searchFiles };