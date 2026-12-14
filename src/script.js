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
  while (start > 0) {
    result += (result ? " " : "") + start;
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
  let i = Math.ceil(start);
  for (; ; i++) {
    if (i % divisor === 0) {
      return i;
    }
  }
}

function collectCharsUntilStop(str, stopChar) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] === stopChar) {
      break;
    }
    result += str[i];
  }
  return result;
}

function collectOddDigits(strOfDigits) {
  let result = "";
  for (let i = 0; i < strOfDigits.length; i++) {
    if (Number(strOfDigits[i]) % 2 === 0) {
      continue;
    }
    result += strOfDigits[i];
  }
  return result;
}

function generateGridUntilTarget(rows, cols, stopR, stopC) {
  const cells = [];
  outer: for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (r === stopR && c === stopC) {
        break outer;
      }
      cells.push(`(${r},${c})`);
    }
  }
  return cells.join(" ");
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
