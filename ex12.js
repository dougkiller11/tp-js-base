
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4]; 
console.log("arr2 avec spread :", arr2); 

function sum(...numbers) {  
  return numbers.reduce((a, b) => a + b, 0);
}

console.log("Somme avec rest :", sum(1, 2, 3, 4)); 
