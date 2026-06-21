# System Information & File Management Utility
## Thunder Hackathon 3.0 Submission

A powerful **Node.js CLI tool** that collects system information, manages environment variables, and performs CRUD operations on workspace files — all using **built-in modules only** (no external dependencies).

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** installed (v14 or higher)
- Any terminal/command prompt (PowerShell, CMD, bash, etc.)

### Installation & Running

1. **Navigate to project folder:**
```bash
cd path/to/virus-system-tool
```

2. **Run the tool:**
```bash
node index.js
```

3. **You'll see the interactive menu:**
```
========================================
SYSTEM TOOL
========================================
Current workspace: C:\...\workspace
1. System Information
2. Environment Variables
3. Create File
4. Read File
5. Update File
6. Delete File
7. Generate JSON Report
8. Change Workspace
9. View File Metadata
10. List Files
11. Rename File
12. Scan Folder (Recursive)
13. Search Files
14. Exit
```

4. **Enter a number (1-14) and follow prompts**

---

## 📋 Features

### Core Requirements ✅

#### 1. **System Information** (Option 1)
- OS Type, Platform, Release
- Hostname, CPU Model, CPU Cores
- Total Memory, Free Memory, **Memory Usage %**
- Home Directory, Uptime, Node Version
- Process ID, Current Working Directory
- **Display Format:** Professional table with borders

#### 2. **Environment Variables** (Option 2)
- Selected variables: PATH, HOME, USER, OS, USERNAME, SHELL
- Graceful handling: Missing values show "Not Set" (no crash)
- Cross-platform: Works on Windows/Linux/Mac
- **Display Format:** Clean table

#### 3. **File CRUD Operations**
- **Create (Option 3):** Multi-line content support (type `END` to finish)
- **Read (Option 4):** Display file content, detect empty files
- **Update (Option 5):** Replace file content (multi-line support)
- **Delete (Option 6):** Remove files safely

#### 4. **File Management**
- **List Files (Option 10):** Show all files in workspace
- **Rename (Option 11):** Change file names, prevent duplicates
- **Metadata (Option 9):** Size (KB), Created/Modified dates, Extension, Full path
- **Scan Folder (Option 12):** Recursive tree view of nested folders
- **Search (Option 13):** Find by name or extension (case-insensitive)

#### 5. **Additional Features**
- **JSON Report (Option 7):** Export system info + env vars to `reports/system-report.json`
- **Change Workspace (Option 8):** Switch to any folder, CRUD operations stay scoped
- **Binary File Detection:** Read `.docx`/`.pdf`/images → clean error message, no crash
- **Activity Logging:** All operations logged to `logs/activity.log` with timestamps
- **Error Handling:** Invalid input → graceful error messages, **never crashes**

---

## 📁 Folder Structure

```
virus-system-tool/
│
├── index.js                    → Main CLI, menu, user interactions
├── systemInfo.js               → System & environment data collection
├── fileManager.js              → CRUD, metadata, search, recursive scan
├── reportGenerator.js          → JSON report generation
├── logger.js                   → Activity logging
│
├── workspace/                  → Default CRUD workspace (user can switch)
│   ├── (files created here)
│   └── (subfolders allowed)
│
├── reports/                    → Generated JSON reports
│   └── system-report.json      → Auto-generated on option 7
│
├── logs/                       → Activity logs
│   └── activity.log            → All operations with timestamps
│
├── README.md                   → This file
└── TEST_CASES.md              → 32 comprehensive test cases

```

---

## 🔧 Technology Stack

| Component | Technology |
|-----------|-----------|
| Language | JavaScript (Node.js) |
| Modules Used | Built-in only: `os`, `fs`, `path`, `readline` |
| No Dependencies | Zero external packages (production-ready) |

---

## 📊 Code Flow & Architecture

### Entry Point: `index.js`
```
User Input (Menu 1-14)
    ↓
handleChoice(choice)
    ↓
Import & call appropriate module
    ↓
printResult() + log()
    ↓
Return to Menu
```

### Module: `systemInfo.js`
```
getSystemInfo()
├── os.platform(), os.type(), os.release()
├── os.cpus(), os.totalmem(), os.freemem()
├── Memory % calculation: (used/total)*100
└── Returns: {platform, hostname, cpuCores, ...}

getEnvVariables()
└── process.env[key] with fallback "Not Set"
```

### Module: `fileManager.js`
```
createFile(name, content)
├── Check: file doesn't exist
├── fs.writeFileSync()
└── Return: {success, message}

readFile(name)
├── Check: file exists
├── Check: is binary? → Block
├── fs.readFileSync("utf-8")
└── Return: {success, content}

updateFile(name, content)
├── Check: file exists
├── fs.writeFileSync() (overwrite)
└── Return: {success, message}

deleteFile(name)
├── Check: file exists
├── fs.unlinkSync()
└── Return: {success, message}

getMetadata(name)
├── fs.statSync()
├── Extract: size, dates, extension
└── Return: {fileName, sizeKB, extension, createdAt, modifiedAt, path}

listFiles()
├── fs.readdirSync()
├── Filter: only files (not folders)
└── Return: [{files}]

renameFile(oldName, newName)
├── Check: old exists, new doesn't exist
├── fs.renameSync()
└── Return: {success, message}

scanFolder(dir, depth)
├── RECURSIVE: for each item
├── If folder: recurse deeper
├── If file: add to result
└── Return: tree structure with indentation

searchFiles(keyword)
├── Call scanFolder() to get all items
├── Filter: name includes keyword (case-insensitive)
└── Return: [{matches}]
```

### Module: `reportGenerator.js`
```
generateReport()
├── Call getSystemInfo()
├── Call getEnvVariables()
├── Add timestamp: ISO format
├── JSON.stringify with 2-space indent
├── fs.writeFileSync() to reports/system-report.json
└── Return: {success, message, path}
```

### Module: `logger.js`
```
log(type, message)
├── type: "INFO" or "ERROR"
├── timestamp: locale string
├── Format: [timestamp] [type] message
├── fs.appendFileSync() (not overwrite, append)
└── Safe: no crash if disk full
```

---

## 🛡️ Error Handling Strategy

| Scenario | Handling |
|----------|----------|
| File not found | `[ERROR]` message, menu returns |
| Binary file read | Detect extension, graceful error |
| Empty file read | `[INFO] File is empty` |
| Invalid menu choice | `[ERROR] Invalid choice`, menu re-displays |
| Workspace change to invalid path | `[ERROR] Path does not exist` |
| Duplicate rename | `[ERROR] A file already exists with name: ...` |
| Disk write failure | Try-catch, error logged |
| Missing values (env vars) | Show `Not Set` instead of undefined |
| **Result:** Zero crashes, always recoverable |

---

## 📝 Usage Examples

### Example 1: Create & Read a File
```
Enter your choice: 3
Enter file name: notes.txt
Enter content (type END on a new line to finish):
My first note here
Another line
END
[INFO] File created: notes.txt

Enter your choice: 4
Enter file name: notes.txt
[INFO] File read successfully
Content:
My first note here
Another line
```

### Example 2: Search & Metadata
```
Enter your choice: 13
Enter search keyword (name or extension): .txt
[INFO] 2 match(es) found
- notes.txt
- readme.txt

Enter your choice: 9
Enter file name: notes.txt
[INFO] Metadata fetched
File Name      : notes.txt
Size (KB)      : 0.03
Extension      : .txt
Created        : 20/6/2026, 3:59:24 pm
Modified       : 20/6/2026, 4:05:10 pm
Path           : C:\...\workspace\notes.txt
```

### Example 3: Recursive Scan with Subfolders
```
Enter your choice: 12

========================================
WORKSPACE TREE
========================================
- notes.txt
- readme.txt
[DIR] subfolder
  - nested.txt
  [DIR] deepfolder
    - deep.txt
```

---

## 📊 Output Formats

### Console Output
- **System Info:** Professional table with `+--+--+` borders
- **File Lists:** Numbered list with indentation for nested folders
- **Messages:** `[INFO] success message` or `[ERROR] error message`

### JSON Report (reports/system-report.json)
```json
{
  "timestamp": "2026-06-20T10:35:29.592Z",
  "systemInfo": {
    "platform": "win32",
    "hostname": "YourPC",
    "cpuCores": 12,
    "usedMemoryPercent": "78.92%",
    ...
  },
  "environmentVariables": {
    "PATH": "...",
    "USERNAME": "darve",
    ...
  }
}
```

### Log File (logs/activity.log)
```
[20/6/2026, 3:59:24 pm] [INFO] File created: notes.txt
[20/6/2026, 4:00:30 pm] [INFO] File read successfully
[20/6/2026, 4:01:45 pm] [INFO] Metadata fetched
[20/6/2026, 4:05:29 pm] [INFO] Report generated at: ...
```

---

## ✅ Testing

**32 comprehensive test cases included:** See `TEST_CASES.md`

Quick test flow:
```bash
node index.js
1           → System Info check
2           → Env Vars check
3           → Create file with multi-line
4           → Read file
5           → Update file with multi-line
10          → List files
12          → Scan folder
13          → Search
7           → Generate JSON report
14          → Exit
```

**Check after run:**
- `logs/activity.log` — all operations logged ✅
- `reports/system-report.json` — valid JSON ✅
- `workspace/` — files created/updated/deleted ✅

---

## 🎯 Evaluation Against Criteria

| Criteria | Implementation |
|----------|-----------------|
| **Correctness of Info Gathering** | `os` module used for all system data, cross-platform compatible |
| **Code Quality** | Modular architecture (5 separate files), reusable functions, no code duplication |
| **Error Handling** | Try-catch blocks, graceful fallbacks, zero crashes on invalid input |
| **Documentation** | This README explains flow, features, examples, folder structure |
| **Output Formatting** | Professional tables, JSON reports, tree views, color-coded [INFO]/[ERROR] tags |
| **Innovation** | Binary detection, recursive scan, search, metadata, logging, memory %, workspace switching |

---

## 🚀 Key Highlights

✨ **Production-Ready CLI**
- Zero external dependencies
- Cross-platform (Windows/Linux/Mac)
- Handles edge cases gracefully
- Comprehensive logging
- Professional output formatting

✨ **Smart Features**
- Binary file detection (prevents gibberish)
- Recursive folder scanning with tree visualization
- Case-insensitive search
- Memory usage percentage calculation
- Activity logging with timestamps

✨ **User-Friendly**
- Interactive menu system
- Multi-line file content input (type `END` to finish)
- Current workspace always visible
- Clear error messages
- Workspace switching on-the-fly

---

## 📌 Requirements Met

✅ JavaScript (Node.js) only
✅ System information collection
✅ Environment variables (graceful handling)
✅ CRUD operations on files
✅ Structured output (console + JSON)
✅ Error handling (never crashes)
✅ Clear documentation (this README)
✅ Code flow & strategy explained

---

## 🎓 Learning Outcomes

Building this tool helped understand:
- Node.js built-in modules (`os`, `fs`, `path`, `readline`)
- Synchronous file operations and their trade-offs
- Recursive algorithms (folder scanning)
- Modular code organization
- Error handling patterns
- CLI application design
- Cross-platform compatibility considerations
- Data validation and security (workspace scoping)

---

---

**Author:** Haseem Darve | Thunder Batch (Coder Army)
