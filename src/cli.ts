#!/usr/bin/env node
  
  import { isSixOrSeven, isSix, isSeven } from './index.js';
  
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log('Usage: check-six-seven <number>');
    console.log('Example: check-six-seven 6');
    process.exit(1);
  }
  
  const num = parseFloat(args[0]);
  
  if (isNaN(num)) {
    console.error('Error: Please provide a valid number');
    process.exit(1);
  }
  
  const result = isSixOrSeven(num);
  
  // Show only the relevant question with siiix seeeeven
  if (isSix(num)) {
    console.log(`Is ${num} equal to 6? true - siiix seeeeven`);
  } else if (isSeven(num)) {
    console.log(`Is ${num} equal to 7? true - siiix seeeeven`);
  } else {
    console.log(`Is ${num} equal to 6? false`);
    console.log(`Is ${num} equal to 7? false`);
    console.log(`Is ${num} equal to 6 or 7? false`);
  }