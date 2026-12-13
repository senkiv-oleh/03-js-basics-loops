/**
 * Task 3.1: Обчислити суму всіх цілих чисел від 1 до n включно за допомогою циклу while.
 */
function sumWithWhile(n) {
  if (n <= 0) {
    return 0;
  }
  let sum = 0;
  let i = 1;
  while (i <= n) {
    sum += i;
    i++;
  }
  return sum;
}

/**
 * Task 3.2: Створити рядок із чисел, відлічуючи від start назад до 1 через пробіл.
 */
function countDownString(start) {
  const result = [];
  while (start) {
    result.push(start);
    start--;
  }
  return result.join(' ');
}

/**
 * Task 3.3: Повторити рядок str вказану кількість разів (times) за допомогою циклу do...while.
 */
function doWhileAtLeastOnce(str, times) {
  let result = '';
  let count = 0;
  do {
    result += str;
    count++;
  } while (count < times);
  return result;
}

/**
 * Task 3.4: Обчислити факторіал числа n (n!) за допомогою циклу for.
 */
function factorialWithFor(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

/**
 * Task 3.5: Обчислити суму всіх парних чисел від 2 до max включно за допомогою циклу for з кроком i += 2.
 */
function sumEvenUpTo(max) {
  let sum = 0;
  for (let i = 2; i <= max; i += 2) {
    sum += i;
  }
  return sum;
}

/**
 * Task 3.6: Знайти перше ціле число, більше або рівне start, яке націло ділиться на divisor.
 */
function findFirstDivisible(start, divisor) {
  for (; ; start++) {
    if (start % divisor === 0) {
      return start;
    }
  }
}

/**
 * Task 3.7: Отримати підрядок із символів рядка str до першого входження stopChar.
 */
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

/**
 * Task 3.8: Створити рядок тільки з непарних цифр із переданого рядка цифр.
 */
function collectOddDigits(strOfDigits) {
  let result = '';
  for (let i = 0; i < strOfDigits.length; i++) {
    if (Number(strOfDigits[i]) % 2 === 0) {
      continue;
    }
    result += strOfDigits[i];
  }
  return result;
}

/**
 * Task 3.9: Згенерувати рядок координат у форматі "(r,c)" для сітки розміром rows x cols.
 */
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

/**
 * Task 3.10: Помножувати start на multiplier у циклі while, поки значення менше за target.
 */
function countIterationsToTarget(start, multiplier, target) {
  let current = start;
  let iterations = 0;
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