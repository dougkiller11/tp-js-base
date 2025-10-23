const nums = [1, 2, 3, 4, 5];

// Trouve le premier nombre > 3
const firstGreaterThan3 = nums.find(n => n > 3);
console.log("Premier nombre > 3:", firstGreaterThan3); // 4

// Vérifie si au moins un nombre < 0
const hasNegative = nums.some(n => n < 0);
console.log("Y a-t-il un nombre négatif ?", hasNegative); // false

// Vérifie si tous les nombres sont > 0
const allPositive = nums.every(n => n > 0);
console.log("Tous les nombres sont-ils positifs ?", allPositive); // true
