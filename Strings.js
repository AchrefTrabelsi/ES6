// Reversed Strings
function solution(str) {
  return str.split("").reverse().join("");
}

// String ends with?
function solution(str, ending) {
  return str.endsWith(ending);
}

// Do I get a bonus?
function bonusTime(salary, bonus) {
  return bonus ? salary * 10 : salary;
}

// Abbreviate a Two Word Name
function abbrevName(name) {
  return name.split(" ").map(w => w[0].toUpperCase()).join(".");
}

// DNA to RNA Conversion
function DNAtoRNA(dna) {
  return dna.replace(/T/g, "U");
}