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

const menuItems = [
  "Classic Burger",
  "Cheese Burger",
  "Veggie Burger",
  "Fries"
];

for(const item in menuItems){
  console.log(item);
}

for (const item of menuItems) {
  console.log(item);
}

for (const item of menuItems) {
  if (item === "Cheese Burger") {
    continue;
  }

  console.log(item);
}

for (const item of menuItems) {
  if (item === "Veggie Burger"){
    continue;
  }
  console.log(item);
}

for (const item of menuItems) {
  console.log(item);}
  
 for (const item of menuItems) {
  if (item === "Cheese Burger") {
    continue;
  }
  if (item === "Veggie Burger") {
    break;
  }
    console.log(item);
}

for (const item of menuItems) {
  if (item === "Classic Burger") {
    continue;
  }
if (item === "Fries") {
    break;
  }
 console.log(item);
}

for (const item of menuItems) {
  if (item === "Cheese Burger") {
    continue;
  }
if (item === "Fries") {
    break;
  }
 console.log(item);
}

const cartItems = [
  { name: "Classic Burger", price: 7, quantity: 2 },
  { name: "Fries", price: 3, quantity: 1 },
  { name: "Shake", price: 5, quantity: 2 }
];
  
for(const items of cartItems){
  console.log(items.price * items.quantity);
}
let cartTotal = 0;

for(const items of cartItems){
  cartTotal += items.price * items.quantity;
}
console.log(cartTotal);

let totalWithoutShake = 0;

for(const items of cartItems){
  if(items.name === "Shake"){
    continue;
}
totalWithoutShake += items.price * items.quantity;
}
console.log(`Cart Tortal: ${totalWithoutShake}`);

for (const items of cartItems) {
  if (items.name === "Fries") {
    console.log(items.price);
    break;
  }
}

let totalQuantity = 0;
for(const items of cartItems){
  totalQuantity += items.quantity;
}console.log(totalQuantity);

for (let i = 0; i < cartItems.length; i++) {
  console.log(cartItems[i].name);
}

for (let i=0; i < cartItems.length; i++){
  console.log(cartItems[i].quantity);
}

for (let i=0; i < cartItems.length; i++){
  console.log(cartItems[i].quantity * cartItems[i].price);
}

