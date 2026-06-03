// Return Negative
function makeNegative(num) {
  return -Math.abs(num);
}

// Remove First and Last Character
function removeChar(str) {
  return str.slice(1, -1);
}

// Remove String Spaces
function noSpace(x) {
  return x.replace(/ /g, "");
}

// Convert boolean to 'Yes' or 'No'
function boolToWord(bool) {
  return bool ? "Yes" : "No";
}

// Convert a Number to a String!
function numberToString(num) {
  return String(num);
}