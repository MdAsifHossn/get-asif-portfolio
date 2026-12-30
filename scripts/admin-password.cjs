// Sets a new dashboard password: node scripts/admin-password.cjs
// Saves the hash in .env.local and prints it for Netlify. The password itself is never stored or shown.
const fs = require("fs"), path = require("path"), readline = require("readline");
const { hashSync } = require("bcryptjs");

const file = path.join(process.cwd(), ".env.local");
const prompt = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: process.stdin.isTTY });
process.stdout.write("New dashboard password (at least 10 characters, typing stays hidden): ");
prompt._writeToOutput = () => {};
prompt.once("line", password => {
  prompt.close();
  console.log();
  if (password.length < 10 || Buffer.byteLength(password) > 72) {
    console.error("Use between 10 and 72 characters. Nothing was changed.");
    process.exitCode = 1;
    return;
  }
  const line = `ADMIN_PASSWORD_HASH=${hashSync(password, 12).replace(/\$/g, "\\$")}`;
  const env = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : "";
  const updated = /^ADMIN_PASSWORD_HASH=.*$/m.test(env) ? env.replace(/^ADMIN_PASSWORD_HASH=.*$/m, () => line) : `${env}${env && !env.endsWith("\n") ? "\n" : ""}${line}\n`;
  fs.writeFileSync(file, updated);
  console.log("Saved in .env.local. In Netlify, open Environment variables, set ADMIN_PASSWORD_HASH to the value below, then redeploy:\n");
  console.log(line.slice("ADMIN_PASSWORD_HASH=".length));
});
