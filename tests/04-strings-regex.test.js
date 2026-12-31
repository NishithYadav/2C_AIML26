import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { toCamelCase, toPascalCase, toSnakeCase, toKebabCase, toTitleCase } from "../src/04-strings-regex/caseConvert.js";
import { isPalindrome, isAnagram, isPangram } from "../src/04-strings-regex/checks.js";
import { wordFrequency, analyzeText } from "../src/04-strings-regex/textStats.js";
import { interpolate, escapeHTML } from "../src/04-strings-regex/templates.js";
import { slugify, truncate, maskSensitive } from "../src/04-strings-regex/format.js";
import { caesarCipher, runLengthEncode, runLengthDecode } from "../src/04-strings-regex/ciphers.js";
import { isValidEmail, isValidURL, isValidPhoneIN, isValidIPv4 } from "../src/04-strings-regex/validators.js";
import { scorePassword, isValidUsername } from "../src/04-strings-regex/password.js";
import { parseMiniMarkdown, parseLogLine } from "../src/04-strings-regex/parsers.js";

describe("04-strings-regex", () => {
    it("converts string casing", () => {
        assert.equal(toCamelCase("hello_world-test"), "helloWorldTest");
        assert.equal(toPascalCase("hello world"), "HelloWorld");
        assert.equal(toSnakeCase("helloWorld"), "hello_world");
        assert.equal(toKebabCase("HelloWorld"), "hello-world");
        assert.equal(toTitleCase("java_script_basics"), "Java Script Basics");
    });

    it("checks palindrome, anagram, and pangram", () => {
        assert.equal(isPalindrome("A man, a plan, a canal: Panama"), true);
        assert.equal(isAnagram("listen", "silent"), true);
        assert.equal(isPangram("The quick brown fox jumps over the lazy dog"), true);
    });

    it("analyzes word frequency and text stats", () => {
        assert.deepEqual(wordFrequency("JS is fun. JS!"), { js: 2, is: 1, fun: 1 });
        assert.equal(analyzeText("Hello world. Bye!").sentences, 2);
    });

    it("interpolates templates and escapes HTML", () => {
        assert.equal(interpolate("Hi {{user.name}}", { user: { name: "Nishith" } }), "Hi Nishith");
        assert.equal(escapeHTML("<script>"), "&lt;script&gt;");
    });

    it("formats strings", () => {
        assert.equal(slugify("JavaScript ES6+ Basics!"), "javascript-es6-basics");
        assert.equal(truncate("Hello World", 8), "Hello...");
        assert.equal(maskSensitive("1234567890", 4), "******7890");
    });

    it("encodes and decodes ciphers", () => {
        assert.equal(caesarCipher("Abc", 2), "Cde");
        assert.equal(runLengthEncode("aaabbc"), "3a2b1c");
        assert.equal(runLengthDecode("3a2b1c"), "aaabbc");
    });

    it("validates common regex formats", () => {
        assert.equal(isValidEmail("test@example.com"), true);
        assert.equal(isValidURL("https://example.com"), true);
        assert.equal(isValidPhoneIN("+91 9876543210"), true);
        assert.equal(isValidIPv4("192.168.0.1"), true);
        assert.equal(isValidIPv4("999.0.0.1"), false);
    });

    it("scores passwords and usernames", () => {
        assert.equal(scorePassword("Str0ng!Pass#2026").label, "Very Strong");
        assert.equal(isValidUsername("nishith_26"), true);
        assert.equal(isValidUsername("123bad"), false);
    });

    it("parses mini markdown and log lines", () => {
        assert.equal(parseMiniMarkdown("# Title **bold**"), "<h1>Title <strong>bold</strong></h1>");
        assert.deepEqual(
            parseLogLine("[2026-01-01T10:00:00Z] ERROR Disk full"),
            { timestamp: "2026-01-01T10:00:00Z", level: "ERROR", message: "Disk full" }
        );
    });
});
