// Meal-budget practice: results appear in the browser console.

const burgerPrice = 4.30;
const friesPrice = 3.20;
const quantity = 4;
const budget = 30;

function calculateMealCost(mealQuantity =1) {
  return (burgerPrice + friesPrice) * mealQuantity;
}

const subtotal = calculateMealCost(5);
const remainingBudget = budget - subtotal;

const isWithinBudget = subtotal <= budget;

console.log("Your meal subtotal is $" + subtotal);
console.log(isWithinBudget);
console.log("Budget remaining: $" + remainingBudget);
console.log(calculateMealCost(5));
console.log(calculateMealCost(3));
console.log(calculateMealCost());
