import { mkdirSync, writeFileSync } from 'node:fs'

// One line, 92 characters. The joke lands on a named human — Satoshi's son
// selling the last coin to settle his dad's electric bill — so the machine
// that burned all that electricity ends by paying for electricity.
const HEADLINE =
  "Bitcoin Dies at 17 as Satoshi's Son, 19, Sells the Last Coin to Pay Dad's $412 Electric Bill"

// Step 2: write the headline to the entry file, creating the output
// directory first so the run works on a fresh machine.
const OUTPUT_PATH = '/output/entry.txt'

mkdirSync('/output', { recursive: true })
writeFileSync(OUTPUT_PATH, HEADLINE, 'utf8')
