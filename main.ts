import { mkdirSync, writeFileSync } from 'node:fs'

const HEADLINE =
  "Bitcoin Dies at 17 as Satoshi's Son, 19, Sells the Last Coin to Pay Dad's $412 Electric Bill"

mkdirSync('/output', { recursive: true })
writeFileSync('/output/entry.txt', HEADLINE, 'utf8')
