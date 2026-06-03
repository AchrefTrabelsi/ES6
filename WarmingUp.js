// Vowel Count
function getCount(str) {
  return (str.match(/[aeiou]/gi) || []).length;
}

// Even or Odd
function evenOrOdd(number) {
  return number % 2 === 0 ? "Even" : "Odd";
}

// Get the Middle Character
function getMiddle(s) {
  const mid = Math.floor(s.length / 2);
  return s.length % 2 === 0 ? s.slice(mid - 1, mid + 1) : s[mid];
}

// Opposite Number
function opposite(number) {
  return -number;
}

// Mumbling
function accum(s) {
  return s.split("").map((c, i) =>
    c.toUpperCase() + c.toLowerCase().repeat(i)
  ).join("-");
}

// You're a square!
function isSquare(n) {
  return n >= 0 && Math.sqrt(n) % 1 === 0;
}

// Disemvowel Trolls
function disemvowel(str) {
  return str.replace(/[aeiou]/gi, "");
}

// Highest and Lowest
function highAndLow(numbers) {
  const arr = numbers.split(" ").map(Number);
  return `${Math.max(...arr)} ${Math.min(...arr)}`;
}

// Exes and Ohs
function XO(str) {
  const s = str.toLowerCase();
  return (s.match(/x/g) || []).length === (s.match(/o/g) || []).length;
}

// Square Every Digit
function squareDigits(num) {
  return Number(String(num).split("").map(d => d * d).join(""));
}

// Shortest Word
function findShort(s) {
  return Math.min(...s.split(" ").map(w => w.length));
}

// Complementary DNA
function DNAStrand(dna) {
  return dna.replace(/[ATCG]/g, c => ({ A:"T", T:"A", C:"G", G:"C" }[c]));
}

// Descending Order
function descendingOrder(n) {
  return parseInt(String(n).split("").sort((a, b) => b - a).join(""));
}

// Sum of Positive
function positiveSum(arr) {
  return arr.filter(n => n > 0).reduce((a, b) => a + b, 0);
}

// Isograms
function isIsogram(str) {
  const s = str.toLowerCase();
  return new Set(s).size === s.length;
}

// List Filtering
function filter_list(l) {
  return l.filter(x => typeof x === "number");
}

// Find the Smallest Integer
function findSmallestInt(args) {
  return Math.min(...args);
}

// Sum of Two Lowest Positive Integers
function sumTwoSmallestNumbers(numbers) {
  return numbers.sort((a, b) => a - b).slice(0, 2).reduce((a, b) => a + b);
}

// Growth of a Population
function nbYear(p0, percent, aug, p) {
  let years = 0;
  while (p0 < p) { p0 = Math.floor(p0 * (1 + percent / 100) + aug); years++; }
  return years;
}

// String Repeat
function repeatStr(r, str) {
  return str.repeat(r);
}