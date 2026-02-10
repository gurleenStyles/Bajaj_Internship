/**
 * Mathematical Service
 * Contains pure functions for mathematical operations
 */

/**
 * Generates Fibonacci sequence up to n terms
 * @param {number} n - Number of terms
 * @returns {number[]} Fibonacci sequence
 */
function generateFibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const result = [0, 1];
  for (let i = 2; i < n; i++) {
    result.push(result[i - 1] + result[i - 2]);
  }
  return result;
}

/**
 * Checks if a number is prime
 * @param {number} num - Number to check
 * @returns {boolean} True if prime
 */
function isPrime(num) {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  const sqrt = Math.sqrt(num);
  for (let i = 3; i <= sqrt; i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

/**
 * Filters prime numbers from an array
 * @param {number[]} numbers - Array of numbers
 * @returns {number[]} Array of prime numbers
 */
function filterPrimes(numbers) {
  return numbers.filter(isPrime);
}

/**
 * Calculates GCD of two numbers using Euclidean algorithm
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} GCD
 */
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}

/**
 * Calculates HCF (GCD) of an array of numbers
 * @param {number[]} numbers - Array of numbers
 * @returns {number} HCF
 */
function calculateHCF(numbers) {
  if (numbers.length === 0) return 0;
  if (numbers.length === 1) return Math.abs(numbers[0]);

  return numbers.reduce((acc, num) => gcd(acc, num));
}

/**
 * Calculates LCM of two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} LCM
 */
function lcm(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
}

/**
 * Calculates LCM of an array of numbers
 * @param {number[]} numbers - Array of numbers
 * @returns {number} LCM
 */
function calculateLCM(numbers) {
  if (numbers.length === 0) return 0;
  if (numbers.length === 1) return Math.abs(numbers[0]);

  return numbers.reduce((acc, num) => lcm(acc, num));
}

module.exports = {
  generateFibonacci,
  filterPrimes,
  calculateHCF,
  calculateLCM,
};
