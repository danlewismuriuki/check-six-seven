// test.ts
import { isSixOrSeven, isSix, isSeven } from './src/index.js';

console.log('Testing isSixOrSeven:');
console.log('6 is 6 or 7?', isSixOrSeven(6));  // true
console.log('7 is 6 or 7?', isSixOrSeven(7));  // true
console.log('5 is 6 or 7?', isSixOrSeven(5));  // false
console.log('8 is 6 or 7?', isSixOrSeven(8));  // false

console.log('\nTesting isSix:');
console.log('6 is 6?', isSix(6));  // true
console.log('7 is 6?', isSix(7));  // false

console.log('\nTesting isSeven:');
console.log('6 is 7?', isSeven(6));  // false
console.log('7 is 7?', isSeven(7));  // true