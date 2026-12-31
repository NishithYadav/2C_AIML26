import { readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

function walk(dir, files = []) {
    for (const entry of readdirSync(dir)) {
        if (entry === ".git" || entry === "node_modules") continue;
        const full = join(dir, entry);
        if (statSync(full).isDirectory()) walk(full, files);
        else files.push(full);
    }
    return files;
}

const allFiles = walk(process.cwd());
const jsModules = allFiles.filter((f) => f.includes("src") && extname(f) === ".js");
const tests = allFiles.filter((f) => f.includes("tests") && f.endsWith(".test.js"));
const htmlLabs = allFiles.filter((f) => extname(f).toLowerCase() === ".html");
const docs = allFiles.filter((f) => extname(f) === ".md");

console.log("2C_AIML26 Repository Summary");
console.log("----------------------------");
console.log(`JS source modules : ${jsModules.length}`);
console.log(`Unit test suites  : ${tests.length}`);
console.log(`HTML labs & pages : ${htmlLabs.length}`);
console.log(`Markdown docs     : ${docs.length}`);
console.log(`Total files       : ${allFiles.length}`);
