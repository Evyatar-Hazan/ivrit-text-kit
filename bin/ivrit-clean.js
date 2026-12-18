#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { cleanHebrew } from '../src/index.js';
const flags = new Set(process.argv.slice(2));
const supported = new Set(['--help', '--keep-niqqud', '--keep-cantillation', '--strip-bidi']);
if ([...flags].some(flag => !supported.has(flag))) {
  console.error('Usage: ivrit-clean [--keep-niqqud] [--keep-cantillation] [--strip-bidi] < input.txt');
  process.exitCode = 2;
} else if (flags.has('--help')) {
  console.log('Usage: ivrit-clean [--keep-niqqud] [--keep-cantillation] [--strip-bidi] < input.txt');
} else {
  try {
    const bytes = readFileSync(0);
    const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
    process.stdout.write(cleanHebrew(text, {
      niqqud: !flags.has('--keep-niqqud'), cantillation: !flags.has('--keep-cantillation'),
      bidiControls: flags.has('--strip-bidi'),
    }));
  } catch (error) {
    console.error(`ivrit-clean: ${error.message}`);
    process.exitCode = 1;
  }
}
