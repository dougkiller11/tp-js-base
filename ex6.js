const nums = [1, 2, 3, 4, 5];

// Multiplie chaque nombre par 2
const doubled = nums.map(n => n * 2);
console.log("Doubled:", doubled); // [2, 4, 6, 8, 10]

// Garde seulement les nombres pairs
const evens = nums.filter(n => n % 2 === 0);
console.log("Even numbers:", evens); // [2, 4]

// Calcule la somme totale
const sum = nums.reduce((acc, n) => acc + n, 0);
console.log("Sum:", sum); // 15
