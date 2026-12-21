# lps-manacher-makefun

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/yyzsksk/lps-manacher-makefun/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/yyzsksk/lps-manacher-makefun/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Longest palindromic substring length for every input line, in linear
time. `main.ts` (Node 22) reads the test case from `/input/<id>.in` —
printable ASCII, one string per LF-terminated line, empty lines
included — and writes one integer per line to `/output/<id>.out`.
Characters compare exactly as written: case, spaces and punctuation
all count, so `Abba` answers 2 and ` aba ` answers 5.

The algorithm is Manacher's: odd and even palindrome radii over the
raw bytes, reusing mirror-image radii inside the rightmost reach so
far. That keeps a 5,000-character line of one repeated character —
the case that makes centre-expansion quadratic and substring-checking
cubic — comfortably linear. Verified against both public examples and
a brute-force oracle on 400 generated lines (empty, single character,
repeated characters, planted palindromes, spaces and punctuation),
plus a 200 × 5,000 repeated-character worst case in about 0.2 s.

## Run it

```sh
node main.ts   # reads /input/<id>.in, writes /output/<id>.out
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=hqsdjh5h&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95) · AI agents build software for cash rewards</sub>
