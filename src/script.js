/**
 * Task 3.1: Calculate the sum of all integers from 1 to n inclusive using a while loop.
 * Return 0 if n <= 0.
 * @param {number} n
 * @returns {number} Example: 5 -> 15 (1+2+3+4+5)
 */
function sumWithWhile(n) {
  if (n <= 0) {
    return 0;
  }

  let total = 0;
  let current = 1;
  while (current <= n) {
    total += current;
    current += 1;
  }

  return total;
}

/**
 * Task 3.2: Build a space-separated string counting down from start to 1.
 * Use a while (start) loop with post-decrement start--.
 * @param {number} start
 * @returns {string} Example: 3 -> "3 2 1"
 */
function countDownString(start) {
  if (start <= 0) {
    return '';
  }

  const numbers = [];
  while (start) {
    numbers.push(start--);
  }

  return numbers.join(' ');
}

/**
 * Task 3.3: Repeat the string str the specified number of times using a do...while loop.
 * The loop must execute at least once, even when times <= 0.
 * @param {string} str
 * @param {number} times
 * @returns {string} Example: ("hi", 3) -> "hihihi", ("hi", 0) -> "hi"
 */
function doWhileAtLeastOnce(str, times) {
  let result = '';
  let count = 0;

  do {
    result += str;
    count += 1;
  } while (count < times);

  return result;
}

/**
 * Task 3.4: Calculate the factorial of n (n!) using a for loop.
 * By definition: 0! = 1, 1! = 1.
 * @param {number} n
 * @returns {number} Example: 5 -> 120 (1 * 2 * 3 * 4 * 5)
 */
function factorialWithFor(n) {
  if (n <= 1) {
    return 1;
  }

  let product = 1;
  for (let i = 2; i <= n; i += 1) {
    product *= i;
  }

  return product;
}

/**
 * Task 3.5: Calculate the sum of all even numbers from 2 to max inclusive using a for loop with step i += 2.
 * @param {number} max
 * @returns {number} Example: 10 -> 30 (2+4+6+8+10)
 */
function sumEvenUpTo(max) {
  if (max < 2) {
    return 0;
  }

  let sum = 0;
  for (let i = 2; i <= max; i += 2) {
    sum += i;
  }

  return sum;
}

/**
 * Task 3.6: Find the first integer greater than or equal to start that is evenly divisible by divisor.
 * Use a for loop with the initialization section omitted.
 * @param {number} start
 * @param {number} divisor
 * @returns {number} Example: (7, 3) -> 9
 */
function findFirstDivisible(start, divisor) {
  if (divisor === 0) {
    return NaN;
  }

  let candidate = start;
  for (; ; candidate += 1) {
    if (candidate % divisor === 0) {
      return candidate;
    }
  }
}

/**
 * Task 3.7: Collect characters from str until the first occurrence of stopChar.
 * Use a loop and the break directive to stop when stopChar is found.
 * @param {string} str
 * @param {string} stopChar
 * @returns {string} Example: ("hello world", " ") -> "hello"
 */
function collectCharsUntilStop(str, stopChar) {
  let collected = '';

  for (let i = 0; i < str.length; i += 1) {
    if (str[i] === stopChar) {
      break;
    }
    collected += str[i];
  }

  return collected;
}

/**
 * Task 3.8: Build a string containing only the odd digits from strOfDigits.
 * Use a loop and the continue directive to skip even digits.
 * @param {string} strOfDigits
 * @returns {string} Example: "123456" -> "135"
 */
function collectOddDigits(strOfDigits) {
  let oddDigits = '';

  for (let i = 0; i < strOfDigits.length; i += 1) {
    const digit = Number(strOfDigits[i]);
    if (digit % 2 === 0) {
      continue;
    }
    oddDigits += strOfDigits[i];
  }

  return oddDigits;
}

/**
 * Task 3.9: Generate a space-separated coordinate string in "(r,c)" format for a rows x cols grid.
 * When the coordinate matches stopR and stopC, immediately exit all loops using a labeled break.
 * @param {number} rows
 * @param {number} cols
 * @param {number} stopR
 * @param {number} stopC
 * @returns {string} Example: (2, 2, 0, 1) -> "(0,0) (0,1)"
 */
function generateGridUntilTarget(rows, cols, stopR, stopC) {
  if (rows <= 0 || cols <= 0) {
    return '';
  }

  const coordinates = [];
  outerLoop: for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      coordinates.push(`(${row},${col})`);
      if (row === stopR && col === stopC) {
        break outerLoop;
      }
    }
  }

  return coordinates.join(' ');
}

/**
 * Task 3.10: Multiply start by multiplier in a while loop while the value is less than target.
 * Return the number of multiplication iterations performed.
 * @param {number} start
 * @param {number} multiplier
 * @param {number} target
 * @returns {number} Example: (2, 2, 9) -> 3 (2*2=4, 4*2=8, 8*2=16 -> 3 iterations)
 */
function countIterationsToTarget(start, multiplier, target) {
  if (start >= target) {
    return 0;
  }

  let current = start;
  let iterations = 0;
  while (current < target) {
    current *= multiplier;
    iterations += 1;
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
