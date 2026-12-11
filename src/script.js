function sumWithWhile(n) {
  let sum = 0;
  let i = 1;
  while (i <= n) {
    sum += i;
    i++;
  }
  return sum;
}

function countDownString(start) {
  let result = "";
  while (start) {
    result += start + (start > 1 ? " " : "");
    start--;
  }
  return result;
}

function doWhileAtLeastOnce(str, times) {
  let result = "";
  let i = 0;
  do {
    result += str;
    i++;
  } while (i < times);
  return result;
}

function factorialWithFor(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

function sumEvenUpTo(max) {
  let sum = 0;
  for (let i = 2; i <= max; i += 2) {
    sum += i;
  }
  return sum;
}

function findFirstDivisible(start, divisor) {
  if (divisor === 0) return NaN;
  for (; start % divisor !== 0; start++) {}
  return start;
}

function collectCharsUntilStop(str, stopChar) {
  let result = "";
  for (let char of str) {
    if (char === stopChar) break;
    result += char;
  }
  return result;
}

function collectOddDigits(strOfDigits) {
  let result = "";
  for (let digit of strOfDigits) {
    if (Number(digit) % 2 === 0) continue;
    result += digit;
  }
  return result;
}

function generateGridUntilTarget(rows, cols, stopR, stopC) {
  let result = [];
  outer:
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      result.push(`(${r},${c})`);
      if (r === stopR && c === stopC) break outer;
    }
  }
  return result.join(" ");
}

function countIterationsToTarget(start, multiplier, target) {
  let count = 0;
  while (start < target) {
    start *= multiplier;
    count++;
  }
  return count;
}

module.exports = {
  sumWithWhile,
  countDownString,
  doWhileAtLeastOnce,
  factorialWithFor,
  sumEvenUpTo,
  findFirstDivisible,
  collectCharsUntilStop,
  collectOddDigits,
  generateGridUntilTarget,
  countIterationsToTarget
};