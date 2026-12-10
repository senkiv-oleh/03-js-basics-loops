function sumWithWhile(n) {
  if (n <= 0) return 0;
  let sum = 0;
  let i = 1;
  while (i <= n) {
    sum += i;
    i++;
  }
  return sum;
}

function countDownString(start) {
  if (start <= 0) return '';
  const result = [];
  while (start) {
    result.push(start--);
  }
  return result.join(' ');
}

function doWhileAtLeastOnce(str, times) {
  let result = '';
  let count = 0;
  do {
    result += str;
    count++;
  } while (count < times);
  return result;
}

function factorialWithFor(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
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
  for (; ; start++) {
    if (start % divisor === 0) {
      return start;
    }
  }
}

function collectCharsUntilStop(str, stopChar) {
  let result = '';
  for (let i = 0; i < str.length; i++) {
    if (str[i] === stopChar) {
      break;
    }
    result += str[i];
  }
  return result;
}

function collectOddDigits(strOfDigits) {
  let result = '';
  for (let i = 0; i < strOfDigits.length; i++) {
    const digit = Number(strOfDigits[i]);
    if (digit % 2 === 0) {
      continue;
    }
    result += strOfDigits[i];
  }
  return result;
}

function generateGridUntilTarget(rows, cols, stopR, stopC) {
  const coords = [];
  outerLoop: for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      coords.push(`(${r},${c})`);
      if (r === stopR && c === stopC) {
        break outerLoop;
      }
    }
  }
  return coords.join(' ');
}

function countIterationsToTarget(start, multiplier, target) {
  let iterations = 0;
  let current = start;
  while (current < target) {
    current *= multiplier;
    iterations++;
  }
  return iterations;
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