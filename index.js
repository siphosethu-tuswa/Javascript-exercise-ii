
function sum(n){
  if(typeof n !== "number" || n % 1 !== 0){
    return "The value passed is not a number"
  }
  let total = 0
  for(let i = 0; i <= n; i++){
    total += i
  }
return total
}
console.log(sum("hello"))

function factorial(num){
for (let i = num; i <= 1; i--){
  result *= 1
}
return count
}
console.log()

function funkyMath(...numbers) {
  if (numbers.length === 2) {
    return numbers[1] - numbers[0];
  } else if (numbers.length === 3) {
    return numbers[0] + numbers[1] + numbers[2];
  } else if (numbers.length === 4) {
    return (numbers[0] + numbers[1]) / (numbers[2] + numbers[3]);
  } else {
    return "Please pass 2, 3 or 4 arguments";
  }
}

console.log(funkyMath(3, 10));
console.log(me);
console.log(funkyMath(1, 2, 3));
console.log(funkyMath(8, 2, 3, 5));   
console.log(funkyMath(5));

let numbers = [1, 2, 33, 45, 6, 44];
let oddNumbers = [];

for (let i = numbers.length - 1; i >= 0; i--) {
  if (numbers[i] % 2 !== 0) {
    oddNumbers.push(numbers[i]);
    numbers.splice(i, 1);
  }
}


oddNumbers.sort((a, b) => a - b);

console.log(oddNumbers);
console.log(numbers);      


let me = {
  firstName: "Siphosethu",
  lastName: "Tuswa",
  age: 25,
  favouriteColour: "blue",
  dreamCar: "Toyota Supra"
};
console.log(me);


me.favouriteFood = "pizza";
console.log(me);


delete me.age;

