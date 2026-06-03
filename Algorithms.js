// Is this a triangle?
function isTriangle(a, b, c) {
  return a + b > c && b + c > a && a + c > b;
}

// Find the next perfect square!
function findNextSquare(sq) {
  const root = Math.sqrt(sq);
  return root % 1 !== 0 ? -1 : (root + 1) ** 2;
}

// Credit Card Mask
function maskify(cc) {
  return cc.slice(0, -4).replace(/./g, "#") + cc.slice(-4);
}

// Sum of Odd Numbers
function rowSumOddNumbers(n) {
  return n ** 3;
}

// Find the divisors!
function divisors(integer) {
  const divs = [];
  for (let i = 2; i <= integer / 2; i++) {
    if (integer % i === 0) divs.push(i);
  }
  return divs.length ? divs : `${integer} is prime`;
}