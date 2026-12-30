// Turns resume.html into the PDF and the preview image the /resume page shows. Uses the installed Edge or Chrome.
const { execFileSync } = require("child_process");
const fs = require("fs"), os = require("os"), path = require("path"), { pathToFileURL } = require("url");

const browser = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find(file => file && fs.existsSync(file));
if (!browser) throw new Error("Install Chrome or Edge, or set CHROME_PATH.");

const page = pathToFileURL(path.join(__dirname, "resume.html")).href;
const out = name => path.join(__dirname, "../public", name);
const run = (...args) => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "resume-"));
  try {
    execFileSync(browser, ["--headless=new", "--disable-gpu", "--no-first-run", `--user-data-dir=${profile}`, "--virtual-time-budget=8000", ...args, page], { stdio: "ignore", timeout: 60000 });
  } finally {
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  }
};
run("--no-pdf-header-footer", `--print-to-pdf=${out("Md-Asif-Hossain-Resume.pdf")}`);
run("--hide-scrollbars", "--force-device-scale-factor=2", "--window-size=794,1123", `--screenshot=${out("images/resume.png")}`);
