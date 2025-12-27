const fs = require("fs");
const path = require("path");


const baseDir = __dirname;
const dataDir = path.join(baseDir, "data");
const infoFile = path.join(dataDir, "info.txt");
const backupFile = path.join(dataDir, "backup.txt");


if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
  console.log(" data folder created");
}

fs.writeFileSync(
  infoFile,
  "Name: Mohamed Hossam\nDate: 2025-12-23\n",
  "utf8"
);
console.log(" info.txt created and written");


fs.appendFileSync(
  infoFile,
  "Role: Full Stack Developer\nCompany: Tourism Company\n",
  "utf8"
);
console.log(" Data appended to info.txt");


if (fs.existsSync(infoFile)) {

  const content = fs.readFileSync(infoFile, "utf8");
  console.log(" File Content:\n", content);
} else {
  console.log(" info.txt does not exist");
}


fs.copyFileSync(infoFile, backupFile);
console.log("File copied to backup.txt");


fs.unlinkSync(backupFile);
console.log(" backup.txt deleted");
