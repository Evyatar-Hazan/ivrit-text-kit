// Hebrew cantillation and ordinary niqqud marks, including dagesh and shin/sin dots.
const vowels = /[\u05B0-\u05BD\u05BF\u05C1\u05C2\u05C7]/gu;
const trope = /[\u0591-\u05AF]/gu;
const bidi = /\p{Bidi_Control}/gu;

export function cleanHebrew(text, {
  niqqud = true, cantillation = true, bidiControls = false,
} = {}) {
  if (typeof text !== 'string') throw new TypeError('Expected a string');
  let result = text.normalize('NFC');
  if (niqqud) result = result.replace(vowels, '');
  if (cantillation) result = result.replace(trope, '');
  if (bidiControls) result = result.replace(bidi, '');
  return result.normalize('NFC');
}
