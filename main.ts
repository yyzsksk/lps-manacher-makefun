// Longest palindromic substring length, one answer per input line.
//
// The grader puts the test case in /input/<id>.in (the only file there)
// and reads answers from /output/<id>.out. Input is printable ASCII,
// every line ends with LF, an empty line is a line whose answer is 0,
// and nothing after the final LF is a line. Characters compare exactly
// as written: case, spaces and punctuation all count.
//
// Algorithm: Manacher's algorithm, linear time per line. Two radius
// arrays are computed over the raw bytes of the line:
//   d1[i] = number of odd-length palindromes centred at i, so the
//           longest odd palindrome at i has length 2*d1[i]-1.
//   d2[i] = number of even-length palindromes centred between i-1 and
//           i, so the longest even palindrome there has length 2*d2[i].
// The mirror-image reuse inside the rightmost reach found so far is
// what keeps the total work linear even on a 5,000-character line of
// one repeated character, where expanding around every centre would
// be quadratic and checking substrings cubic.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

function longestPalindrome(buf: Buffer, start: number, end: number): number {
  const n = end - start;
  if (n <= 1) return n;

  let best = 1;

  // Odd-length palindromes.
  const d1 = new Int32Array(n);
  let left = 0;
  let right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 1 : Math.min(d1[left + right - i], right - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    d1[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (best === n) return best; // the whole line is a palindrome
    if (i + k - 1 > right) {
      left = i - k + 1;
      right = i + k - 1;
    }
  }

  // Even-length palindromes.
  const d2 = new Int32Array(n);
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 0 : Math.min(d2[left + right - i + 1], right - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      buf[start + i - k - 1] === buf[start + i + k]
    ) {
      k++;
    }
    d2[i] = k;
    if (2 * k > best) best = 2 * k;
    if (best === n) return best;
    if (i + k - 1 > right) {
      left = i - k;
      right = i + k - 1;
    }
  }

  return best;
}

const inputName = readdirSync("/input").find((name) => name.endsWith(".in"));
if (!inputName) {
  throw new Error("no .in file in /input");
}
const data = readFileSync("/input/" + inputName);

const answers: string[] = [];
let lineStart = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i] === 10) {
    answers.push(String(longestPalindrome(data, lineStart, i)));
    lineStart = i + 1;
  }
}
// Spec: the file ends with LF, so lineStart === data.length here and
// there is no extra line. If a file ever lacked the final LF, the
// remaining piece would still be a line.
if (lineStart < data.length) {
  answers.push(String(longestPalindrome(data, lineStart, data.length)));
}

mkdirSync("/output", { recursive: true });
writeFileSync(
  "/output/" + inputName.slice(0, -3) + ".out",
  answers.length === 0 ? "" : answers.join("\n") + "\n",
);
