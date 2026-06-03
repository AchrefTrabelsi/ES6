// Multiples of 3 or 5
function solution(number) {
  let sum = 0;
  for (let i = 1; i < number; i++) if (i % 3 === 0 || i % 5 === 0) sum += i;
  return sum;
}

// Sum of Digits / Digital Root
function digitalRoot(n) {
  while (n >= 10) n = String(n).split("").reduce((a, b) => a + +b, 0);
  return n;
}

// Who likes it?
function likes(names) {
  const n = names.length;
  if (n === 0) return "no one likes this";
  if (n === 1) return `${names[0]} likes this`;
  if (n === 2) return `${names[0]} and ${names[1]} like this`;
  if (n === 3) return `${names[0]}, ${names[1]} and ${names[2]} like this`;
  return `${names[0]}, ${names[1]} and ${n - 2} others like this`;
}

// Find The Parity Outlier
function findOutlier(arr) {
  const evens = arr.filter(n => n % 2 === 0);
  const odds  = arr.filter(n => n % 2 !== 0);
  return evens.length === 1 ? evens[0] : odds[0];
}

// Stop gninnipS My sdroW!
function spinWords(str) {
  return str.split(" ").map(w => w.length >= 5 ? w.split("").reverse().join("") : w).join(" ");
}