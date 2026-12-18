# כלי ניקוי טקסט בעברית | Ivrit Text Kit

כלי קטן, ללא תלויות, ליצירת מפתח חיפוש מטקסט עברי מנוקד. הטקסט המקורי נשאר אצלכם: כדאי לשמור אותו בנפרד לצורכי תצוגה.

A small, dependency-free library and CLI that normalizes Hebrew text for search by removing niqqud and cantillation marks by default, without modifying the original file.

## Install

```sh
npm install github:Evyatar-Hazan/ivrit-text-kit
```

Or clone this repository and run it directly with Node.js 22 or newer. No build step and no dependencies.

## Usage

```js
import { cleanHebrew } from 'ivrit-text-kit';

cleanHebrew('שָׁלוֹם, עוֹלָם!'); // 'שלום, עולם!'
cleanHebrew('\u2067שָׁלוֹם\u2069', { bidiControls: true }); // 'שלום'
```

Options:
- `{ niqqud: false }` keeps niqqud.
- `{ cantillation: false }` keeps cantillation marks.
- `{ bidiControls: true }` also removes bidi control characters.

## CLI

```sh
printf '%s\n' 'שָׁלוֹם, עוֹלָם!' | npx --package github:Evyatar-Hazan/ivrit-text-kit ivrit-clean
# שלום, עולם!

node bin/ivrit-clean.js --strip-bidi < copied.txt
node bin/ivrit-clean.js --keep-niqqud --keep-cantillation < copied.txt
```

The command reads UTF-8 from stdin, writes to stdout, and does not access the network. It keeps input line breaks and rejects invalid UTF-8.

## Behavior

The library normalizes input to NFC and removes Hebrew niqqud and cantillation by default. Hebrew punctuation (maqaf, paseq, sof pasuq, and nun hafukha) is preserved. U+05C4 and U+05C5 (upper and lower dots) are also preserved. Non-Hebrew combining marks are not stripped. Bidi controls are kept unless you opt in to removing them; removing them may change how mixed-direction text displays. This is not a visual reordering algorithm or a security sanitizer. Do not substitute the cleaned copy for the original.

## Tests

```sh
npm test
```

Requires Node.js 22 or newer.

## License

MIT. See [LICENSE](LICENSE).

Developed with AI assistance. Reference: [Unicode Bidirectional Algorithm](https://www.unicode.org/reports/tr9/).
