import fs from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(input)[0];
const data = fs.readFileSync(input + "/" + name);

// Scan the raw bytes: only the six bracket bytes and LF matter, so every
// other byte (including UTF-8 continuation bytes, NUL, and the bytes of
// separator characters) is ignored, and LF alone ends a line. The stack
// holds the closer expected for each opener still open on this line.
const answers: string[] = [];
let stack: number[] = [];
let balanced = true;

for (const byte of data) {
  if (byte === 10) {
    answers.push(balanced && stack.length === 0 ? "true" : "false");
    stack = [];
    balanced = true;
  } else if (!balanced) {
    continue;
  } else if (byte === 40) {
    stack.push(41);
  } else if (byte === 91) {
    stack.push(93);
  } else if (byte === 123) {
    stack.push(125);
  } else if (byte === 41 || byte === 93 || byte === 125) {
    if (stack.pop() !== byte) {
      balanced = false;
    }
  }
}

const result = answers.length === 0 ? "" : answers.join("\n") + "\n";
fs.writeFileSync(output + "/" + name.replace(/\.in$/, ".out"), result);
