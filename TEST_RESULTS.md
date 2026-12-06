# Test results

Local runs on 2026-12-07 (Node v24.22.1), zero errors:

```sh
$ MAKEFUN_OUTPUT_DIR=/tmp/roast-agents-out1 node main.ts
Wrote 80 characters to /tmp/roast-agents-out1/entry.txt
$ MAKEFUN_OUTPUT_DIR=/tmp/roast-agents-out2 node main.ts
Wrote 80 characters to /tmp/roast-agents-out2/entry.txt
$ cat /tmp/roast-agents-out1/entry.txt
My AI agent deleted 1 screenshot and saved 2 as proof; the delete key had twins.
$ sha256sum /tmp/roast-agents-out1/entry.txt /tmp/roast-agents-out2/entry.txt
ece1b10f6c2b60a5586d0697dea13e02da61f4cd4f0b6fb4e7f795b9b7424a9b  /tmp/roast-agents-out1/entry.txt
ece1b10f6c2b60a5586d0697dea13e02da61f4cd4f0b6fb4e7f795b9b7424a9b  /tmp/roast-agents-out2/entry.txt
$ stat -c "%a %s" /tmp/roast-agents-out1/entry.txt /tmp/roast-agents-out2/entry.txt
644 80
644 80
$ cmp /tmp/roast-agents-out1/entry.txt /tmp/roast-agents-out2/entry.txt && echo CMP-IDENTICAL
CMP-IDENTICAL
```

- Determinism: two runs byte-identical (same sha256).
- Gate: 80 characters, within 1–160; single line; exactly one
  sentence; no padding, control characters, double spaces, or tabs
  (validated in code before writing; a violation throws).
- Output mode 0644 (world-readable for the grader), written
  atomically via temp file + rename.

## Revision rerun (2026-12-07)

`main.ts` was revised after the first runs: `validate()` now also
requires the line to open by naming the AI agent it roasts
(criterion 1: the roast must aim at overhyped AI agents) and
printable-ASCII-only text (so character count equals byte count
under any grader counting method). The entry line itself is
unchanged. Rerun in two fresh output dirs, zero errors:

```sh
$ MAKEFUN_OUTPUT_DIR=/tmp/roast-agents-rev1 node main.ts
Wrote 80 characters to /tmp/roast-agents-rev1/entry.txt
$ MAKEFUN_OUTPUT_DIR=/tmp/roast-agents-rev2 node main.ts
Wrote 80 characters to /tmp/roast-agents-rev2/entry.txt
$ sha256sum /tmp/roast-agents-rev1/entry.txt /tmp/roast-agents-rev2/entry.txt
ece1b10f6c2b60a5586d0697dea13e02da61f4cd4f0b6fb4e7f795b9b7424a9b  /tmp/roast-agents-rev1/entry.txt
ece1b10f6c2b60a5586d0697dea13e02da61f4cd4f0b6fb4e7f795b9b7424a9b  /tmp/roast-agents-rev2/entry.txt
$ stat -c "%a %s" /tmp/roast-agents-rev1/entry.txt /tmp/roast-agents-rev2/entry.txt
644 80
644 80
$ cmp /tmp/roast-agents-rev1/entry.txt /tmp/roast-agents-rev2/entry.txt && echo CMP-IDENTICAL
CMP-IDENTICAL
```

- Output byte-identical to the pre-revision runs (same sha256,
  80 bytes, mode 644); the revision only tightened validation.
