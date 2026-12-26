// Script to replace environment variables in markdown files before build
// Usage: node scripts/replace-md-env-vars.js

const fs = require("fs");
const path = require("path");

// The values the pages need. A page with one left unfilled stops the build with
// "CONTACT_EMAIL is not defined", because MDX reads `${NAME}` as code.
const previewValues = {
  CONTACT_EMAIL: "contact-email-not-set@example.com",
  CADENCE_DOCS_BASE_URL: "http://localhost:3000",
  OFFICE_ADDRESS: "(office address not set)",
};

// Vercel previews of pull requests don't have these values. They get obvious
// stand-ins, so the preview can be read. The live site never does: there, a
// missing value stops the build.
const missing = Object.keys(previewValues).filter((name) => process.env[name] === undefined);
if (missing.length > 0) {
  if (process.env.VERCEL_ENV !== "preview") {
    console.error(`Missing environment variables: ${missing.join(", ")}`);
    process.exit(1);
  }
  console.warn(`Preview: using stand-ins for ${missing.join(", ")}`);
  missing.forEach((name) => {
    process.env[name] = previewValues[name];
  });
}

// Get all environment variable names from process.env
const envVars = Object.keys(process.env);

// Directory to search for markdown files
// The live pages, every frozen version, and the translations.
const docsDirs = ["docs", "versioned_docs", "i18n"].map((d) => path.resolve(__dirname, "..", d)).filter((d) => fs.existsSync(d));

function getAllMarkdownFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getAllMarkdownFiles(filePath));
    } else if (file.endsWith(".md")) {
      results.push(filePath);
    }
  });
  return results;
}

function replaceEnvVarsInFile(filePath) {
  let content = fs.readFileSync(filePath, "utf8");
  let replaced = false;
  envVars.forEach((varName) => {
    const envValue = process.env[varName] || "";
    // Replace ${VAR_NAME} and $VAR_NAME
    const regex = new RegExp(`\\$\\{${varName}\\}|\\$${varName}`, "g");
    if (regex.test(content)) {
      content = content.replace(regex, envValue);
      replaced = true;
    }
  });
  if (replaced) {
    fs.writeFileSync(filePath, content, "utf8");
    console.log(`Replaced env vars in: ${filePath}`);
  }
}

function main() {
  const mdFiles = docsDirs.flatMap(getAllMarkdownFiles);
  mdFiles.forEach(replaceEnvVarsInFile);
  console.log("Environment variable replacement complete.");
}

main();
