// Basic Mathematical Operations
function basicOp(operation, value1, value2) {
  const ops = { "+": (a,b) => a+b, "-": (a,b) => a-b, "*": (a,b) => a*b, "/": (a,b) => a/b };
  return ops[operation](value1, value2);
}

// Sum of the first nth term of Series
function seriesSum(n) {
  let sum = 0, den = 1;
  for (let i = 0; i < n; i++, den += 3) sum += 1 / den;
  return sum.toFixed(2);
}

// Keep Hydrated!
function litres(time) {
  return Math.floor(time * 0.5);
}

// Century From Year
function century(year) {
  return Math.ceil(year / 100);
}

// Beginner - Lost Without a Map
function maps(x) {
  return x.map(n => n * 2);
}