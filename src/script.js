/**
 * Task 3.1: РћР±С‡РёСЃР»РёС‚Рё СЃСѓРјСѓ С†С–Р»РёС… С‡РёСЃРµР» РІС–Рґ 1 РґРѕ n РІРєР»СЋС‡РЅРѕ Р·Р° РґРѕРїРѕРјРѕРіРѕСЋ while.
 * Р”Р»СЏ n <= 0 РїРѕРІРµСЂРЅСѓС‚Рё 0.
 * @param {number} n
 * @returns {number}
 */
function sumWithWhile(n) {
  let sum = 0;
  let current = 1;

  while (current <= n) {
    sum += current;
    current += 1;
  }

  return sum;
}

/**
 * Task 3.2: Р—С–Р±СЂР°С‚Рё С‡РёСЃР»Р° РІС–Рґ start РґРѕ 1 Сѓ СЂСЏРґРѕРє, СЂРѕР·РґС–Р»РµРЅРёР№ РїСЂРѕР±С–Р»Р°РјРё.
 * @param {number} start
 * @returns {string}
 */
function countDownString(start) {
  if (!Number.isFinite(start) || start <= 0) {
    return '';
  }

  const numbers = [];

  while (start) {
    numbers.push(start);
    start -= 1;
  }

  return numbers.join(' ');
}

/**
 * Task 3.3: РџРѕРІС‚РѕСЂРёС‚Рё СЂСЏРґРѕРє С‰РѕРЅР°Р№РјРµРЅС€Рµ РѕРґРёРЅ СЂР°Р· Р·Р° РґРѕРїРѕРјРѕРіРѕСЋ do...while.
 * @param {string} str
 * @param {number} times
 * @returns {string}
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
 * Task 3.4: РћР±С‡РёСЃР»РёС‚Рё С„Р°РєС‚РѕСЂС–Р°Р» n Р·Р° РґРѕРїРѕРјРѕРіРѕСЋ С†РёРєР»Сѓ for.
 * @param {number} n
 * @returns {number}
 */
function factorialWithFor(n) {
  let factorial = 1;

  for (let number = 2; number <= n; number += 1) {
    factorial *= number;
  }

  return factorial;
}

/**
 * Task 3.5: РћР±С‡РёСЃР»РёС‚Рё СЃСѓРјСѓ РїР°СЂРЅРёС… С‡РёСЃРµР» РІС–Рґ 2 РґРѕ max Р·Р° РґРѕРїРѕРјРѕРіРѕСЋ for.
 * @param {number} max
 * @returns {number}
 */
function sumEvenUpTo(max) {
  let sum = 0;

  for (let number = 2; number <= max; number += 2) {
    sum += number;
  }

  return sum;
}

/**
 * Task 3.6: Р—РЅР°Р№С‚Рё РїРµСЂС€Рµ С‡РёСЃР»Рѕ РЅРµ РјРµРЅС€Рµ start, СЏРєРµ РґС–Р»РёС‚СЊСЃСЏ РЅР° divisor.
 * Р¦РёРєР» for РЅР°РІРјРёСЃРЅРѕ РЅРµ РјР°С” СЃРµРєС†С–С— С–РЅС–С†С–Р°Р»С–Р·Р°С†С–С—.
 * @param {number} start
 * @param {number} divisor
 * @returns {number}
 */
function findFirstDivisible(start, divisor) {
  if (divisor === 0) {
    return NaN;
  }

  for (; start % divisor !== 0; start += 1) {
    // Р—Р±С–Р»СЊС€СѓС”РјРѕ start, РґРѕРєРё РЅРµ Р·РЅР°Р№РґРµРјРѕ С‡РёСЃР»Рѕ Р±РµР· РѕСЃС‚Р°С‡С–.
  }

  return start;
}

/**
 * Task 3.7: Р—С–Р±СЂР°С‚Рё СЃРёРјРІРѕР»Рё РґРѕ РїРµСЂС€РѕС— РїРѕСЏРІРё stopChar, РІРёРєРѕСЂРёСЃС‚РѕРІСѓСЋС‡Рё break.
 * @param {string} str
 * @param {string} stopChar
 * @returns {string}
 */
function collectCharsUntilStop(str, stopChar) {
  let result = '';

  for (const character of str) {
    if (character === stopChar) {
      break;
    }

    result += character;
  }

  return result;
}

/**
 * Task 3.8: Р—С–Р±СЂР°С‚Рё РЅРµРїР°СЂРЅС– С†РёС„СЂРё Р· СЂСЏРґРєР°, РїСЂРѕРїСѓСЃРєР°СЋС‡Рё РїР°СЂРЅС– С‡РµСЂРµР· continue.
 * @param {string} strOfDigits
 * @returns {string}
 */
function collectOddDigits(strOfDigits) {
  let result = '';

  for (const character of strOfDigits) {
    const digit = Number(character);

    if (digit % 2 === 0) {
      continue;
    }

    result += character;
  }

  return result;
}

/**
 * Task 3.9: РџРµСЂРµР»С–С‡РёС‚Рё РєРѕРѕСЂРґРёРЅР°С‚Рё СЃС–С‚РєРё РґРѕ Р·Р°РґР°РЅРѕС— РєРѕРѕСЂРґРёРЅР°С‚Рё РІРєР»СЋС‡РЅРѕ.
 * РџРѕР·РЅР°С‡РµРЅРёР№ break РїСЂРёРїРёРЅСЏС” РѕР±РёРґРІР° С†РёРєР»Рё.
 * @param {number} rows
 * @param {number} cols
 * @param {number} stopR
 * @param {number} stopC
 * @returns {string}
 */
function generateGridUntilTarget(rows, cols, stopR, stopC) {
  const coordinates = [];

  grid: for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      coordinates.push(`(${row},${col})`);

      if (row === stopR && col === stopC) {
        break grid;
      }
    }
  }

  return coordinates.join(' ');
}

/**
 * Task 3.10: РњРЅРѕР¶РёС‚Рё РїРѕС‚РѕС‡РЅРµ Р·РЅР°С‡РµРЅРЅСЏ, РїРѕРєРё РІРѕРЅРѕ РјРµРЅС€Рµ target,
 * С– РїРѕРІРµСЂРЅСѓС‚Рё РєС–Р»СЊРєС–СЃС‚СЊ РјРЅРѕР¶РµРЅСЊ.
 * @param {number} start
 * @param {number} multiplier
 * @param {number} target
 * @returns {number}
 */
function countIterationsToTarget(start, multiplier, target) {
  let iterations = 0;

  while (start < target) {
    start *= multiplier;
    iterations += 1;

    // Р—Р°С…РёСЃС‚ РІС–Рґ РЅРµСЃРєС–РЅС‡РµРЅРЅРѕРіРѕ С†РёРєР»Сѓ РґР»СЏ multiplier <= 1.
    if (multiplier <= 1) {
      break;
    }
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

