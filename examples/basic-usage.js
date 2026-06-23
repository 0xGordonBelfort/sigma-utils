import { formatNumber, truncate } from "../src/index.js";

console.log(formatNumber(1234567));        // "1,234,567"
console.log(truncate("hello world", 5));   // "hello…"
