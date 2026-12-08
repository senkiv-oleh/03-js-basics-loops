// 3.1 - Сума чисел
function sumWithWhile(n) {
  let sum = 0;
  let i = 1;
  while (i <= n) {
    sum += i;
    i++;
  }
  return sum;
}

// 3.2 - Зворотний відлік
function countDownString(start) {
  let result = "";
  if (start <= 0) return result;
  while (start) {
    result += start + " ";
    start--;
  }
  return result.trim();
}

// 3.3 - Повторення рядка
function doWhileAtLeastOnce(str, times) {
  let result = "";
  let i = 0;
  do {
    result += str;
    i++;
  } while (i < times);
  return result;
}

// 3.4 - Факторіал
function factorialWithFor(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

// 3.5 - Сума парних чисел
function sumEvenUpTo(max) {
  let sum = 0;
  for (let i = 2; i <= max; i += 2) {
    sum += i;
  }
  return sum;
}

// 3.6 - Пошук кратного числа
function findFirstDivisible(start, divisor) {
  if (divisor === 0) return undefined;
  for (; ; start++) {
    if (start % divisor === 0) {
      return start;
    }
  }
}

// 3.7 - Зупинка через break
function collectCharsUntilStop(str, stopChar) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] === stopChar) break;
    result += str[i];
  }
  return result;
}

// 3.8 - Пропуск через continue
function collectOddDigits(strOfDigits) {
  let result = "";
  for (let i = 0; i < strOfDigits.length; i++) {
    if (Number(strOfDigits[i]) % 2 === 0) continue;
    result += strOfDigits[i];
  }
  return result;
}

// 3.9 - Вкладені цикли та мітка
function generateGridUntilTarget(rows, cols, stopR, stopC) {
  let result = "";
  outer:
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      result += `(${r},${c}) `;
      if (r === stopR && c === stopC) {
        break outer;
      }
    }
  }
  return result.trim();
}

// 3.10 - Кількість ітерацій
function countIterationsToTarget(start, multiplier, target) {
  let count = 0;
  while (start < target) {
    let next = start * multiplier;
    if (next <= start) break;
    start = next;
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
