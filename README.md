# six-seven

> Check if a number is 6 or 7 - inspired by the viral meme 🎯

A fun CLI tool and TypeScript library that checks if a number is 6 or 7, complete with the iconic "siiix seeeeven" response.

## Installation

### Global (CLI usage)

```bash
npm install -g six-seven
```

### Local (as a library)

```bash
npm install six-seven
```

## Usage

### CLI

```bash
six-seven 6
# Output:
# Is 6 equal to 6? true - siiix seeeeven

six-seven 7
# Output:
# Is 7 equal to 7? true - siiix seeeeven

six-seven 5
# Output:
# Is 5 equal to 6? false
# Is 5 equal to 7? false
# Is 5 equal to 6 or 7? false
```

### As a Library

```typescript
import { isSixOrSeven, isSix, isSeven } from "six-seven";

console.log(isSixOrSeven(6)); // true
console.log(isSixOrSeven(7)); // true
console.log(isSixOrSeven(5)); // false

console.log(isSix(6)); // true
console.log(isSeven(7)); // true
```

## API

### `isSixOrSeven(num: number): boolean`

Returns `true` if the number is 6 or 7, otherwise `false`.

### `isSix(num: number): boolean`

Returns `true` if the number is exactly 6, otherwise `false`.

### `isSeven(num: number): boolean`

Returns `true` if the number is exactly 7, otherwise `false`.

## About

Inspired by the viral "Is it 6 or 7?" meme. Built with TypeScript for maximum type safety when checking if your numbers are 6 or 7.

## License

MIT © [Dan Lewis Muriuki](https://github.com/danlewismuriuki)

## Links

- [GitHub Repository](https://github.com/danlewismuriuki/check-six-seven)
- [npm Package](https://www.npmjs.com/package/six-seven)
- [Report Issues](https://github.com/danlewismuriuki/check-six-seven/issues)

---

Made with ❤️ and memes
