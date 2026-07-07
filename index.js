// String manipulation functions
function reverseString(str) {
  if (typeof str !== 'string') {
    return '';
  }
  return str.split('').reverse().join('');
}

function countCharacters(str) {
  if (typeof str !== 'string') {
    return 0;
  }
  return str.length;
}

function capitalizeWords(sentence) {
  if (typeof sentence !== 'string' || sentence.trim() === '') {
    return '';
  }

  return sentence
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// Array functions
function findMax(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    return null;
  }
  return Math.max(...numbers);
}

function findMin(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    return null;
  }
  return Math.min(...numbers);
}

function sumArray(numbers) {
  if (!Array.isArray(numbers)) {
    return 0;
  }
  return numbers.reduce((total, value) => total + value, 0);
}

function filterArray(numbers, condition) {
  if (!Array.isArray(numbers)) {
    return [];
  }
  if (typeof condition !== 'function') {
    return numbers;
  }
  return numbers.filter(condition);
}

// Mathematical functions
function factorial(n) {
  if (!Number.isInteger(n)) {
    return null;
  }
  if (n < 0) {
    return null;
  }
  if (n === 0 || n === 1) {
    return 1;
  }

  let result = 1;
  for (let i = 2; i <= n; i += 1) {
    result *= i;
  }
  return result;
}

function isPrime(n) {
  if (!Number.isInteger(n) || n <= 1) {
    return false;
  }
  if (n === 2) {
    return true;
  }
  if (n % 2 === 0) {
    return false;
  }

  const limit = Math.sqrt(n);
  for (let i = 3; i <= limit; i += 2) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
}

function fibonacciSequence(terms) {
  if (!Number.isInteger(terms) || terms <= 0) {
    return [];
  }
  if (terms === 1) {
    return [0];
  }

  const sequence = [0, 1];
  for (let i = 2; i < terms; i += 1) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }

  return sequence;
}

// Simple demo/test output
console.log('Reverse:', reverseString('hello'));
console.log('Characters:', countCharacters('JavaScript'));
console.log('Capitalized:', capitalizeWords('javascript is fun'));
console.log('Max:', findMax([3, 7, 1, 9]));
console.log('Min:', findMin([3, 7, 1, 9]));
console.log('Sum:', sumArray([1, 2, 3, 4]));
console.log('Filtered:', filterArray([1, 2, 3, 4, 5], (value) => value > 3));
console.log('Factorial:', factorial(5));
console.log('Prime:', isPrime(13));
console.log('Fibonacci:', fibonacciSequence(8));

module.exports = {
  reverseString,
  countCharacters,
  capitalizeWords,
  findMax,
  findMin,
  sumArray,
  filterArray,
  factorial,
  isPrime,
  fibonacciSequence,
};
