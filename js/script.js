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

const addCheeseburgerButton = document.querySelector("#add-cheeseburger");
const addDoubleCheeseburgerButton = document.querySelector("#add-double-cheeseburger");
const addGrilledChickenButton = document.querySelector("#add-grilled-chicken");
const addFriesButton = document.querySelector("#add-fries");
const navCartCount = document.querySelector("#nav-cart-count");
const cartCount = document.querySelector("#cart-count");
const cartSubtotal = document.querySelector("#cart-subtotal");
const cartList = document.querySelector("#cart-list");
const cartEmpty = document.querySelector("#cart-empty");
const clearCartButton = document.querySelector("#clear-cart");

const cheeseburger = { name: "Cheeseburger", price: burgerPrice, quantity: 0 };
const fries = { name: "Fries", price: friesPrice, quantity: 0 };
const doubleCheeseburger = {
  name: "Double Cheeseburger",
  price: 7.40,
  quantity: 0
};
const grilledChicken = {
  name: "Grilled Chicken Sandwich",
  price: 5.50,
  quantity: 0
};
const taterTots = { name: "Tater Tots", price: 3.00, quantity: 0 };
const chickenTenders = { name: "Chicken Tenders", price: 6.20, quantity: 0 };
const biscuitsByGravy = {
  white: { name: "Biscuits and Gravy (White)", price: 6.45, quantity: 0 },
  sausage: { name: "Biscuits and Gravy (Sausage)", price: 6.45, quantity: 0 },
  both: { name: "Biscuits and Gravy (Both gravies)", price: 6.45, quantity: 0 }
};
const oreoBySize = {
  regular: { name: "Oreo Shake (Regular)", price: 3.78, quantity: 0 },
  large: { name: "Oreo Shake (Large)", price: 5.20, quantity: 0 }
};
const chocolateBySize = {
  regular: { name: "Chocolate Shake (Regular)", price: 3.20, quantity: 0 },
  large: { name: "Chocolate Shake (Large)", price: 5.00, quantity: 0 }
};
const vanillaBySize = {
  regular: { name: "Vanilla Shake (Regular)", price: 3.10, quantity: 0 },
  large: { name: "Vanilla Shake (Large)", price: 5.00, quantity: 0 }
};
const orderItems = [
  cheeseburger, fries, doubleCheeseburger, grilledChicken, taterTots, chickenTenders,
  biscuitsByGravy.white, biscuitsByGravy.sausage, biscuitsByGravy.both,
  oreoBySize.regular, oreoBySize.large,
  chocolateBySize.regular, chocolateBySize.large,
  vanillaBySize.regular, vanillaBySize.large
];
const cartStorageKey = "damn-good-burger-cart";

function restoreCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartStorageKey));
    if (Array.isArray(saved)) {
      for (const [index, item] of orderItems.entries()) {
        const savedQuantity = saved[index];
        if (Number.isSafeInteger(savedQuantity) && savedQuantity >= 0) {
          item.quantity = savedQuantity;
        }
      }
    }
  } catch {
    // The cart still works for this visit if saved data is unavailable.
  }
}

function saveCart() {
  try {
    localStorage.setItem(cartStorageKey, JSON.stringify(orderItems.map((item) => item.quantity)));
  } catch {
    // Keep the current cart usable if storage is unavailable.
  }
}


function updateCartDisplay() {
  let itemCount = 0;
  let total = 0;
  const focusedControl = cartList.contains(document.activeElement)
    ? document.activeElement.dataset.cartControl
    : undefined;
  cartList.replaceChildren();

  for (const [index, item] of orderItems.entries()) {
    if (item.quantity === 0) {
      continue;
    }

    const lineTotal = item.price * item.quantity;
    const row = document.createElement("li");
    row.textContent = `${item.name} × ${item.quantity} — $${lineTotal.toFixed(2)}`;
    const minusButton = document.createElement("button");
    minusButton.type = "button";
    minusButton.dataset.cartControl = `${index}-minus`;
    minusButton.textContent = "−";
    minusButton.setAttribute("aria-label", `Remove one ${item.name}`);
    minusButton.addEventListener("click", () => {
      item.quantity -= 1;
      updateCartDisplay();
    });

    const plusButton = document.createElement("button");
    plusButton.type = "button";
    plusButton.dataset.cartControl = `${index}-plus`;
    plusButton.textContent = "+";
    plusButton.setAttribute("aria-label", `Add one ${item.name}`);
    plusButton.addEventListener("click", () => {
      addItem(item);
    });

    row.append(" ", minusButton, " ", plusButton);
    cartList.append(row);

    itemCount += item.quantity;
    total += lineTotal;
  }

  const label = itemCount === 1 ? "item" : "items";
  cartCount.textContent = `Cart: ${itemCount} ${label}`;
  navCartCount.textContent = String(itemCount);
  cartSubtotal.textContent = `Subtotal: $${total.toFixed(2)}`;
  cartList.hidden = itemCount === 0;
  cartEmpty.hidden = itemCount > 0;
  clearCartButton.hidden = itemCount === 0;
  saveCart();

  if (focusedControl) {
    const nextFocus = cartList.querySelector(`[data-cart-control="${focusedControl}"]`)
      ?? cartList.querySelector("button")
      ?? addCheeseburgerButton;
    nextFocus.focus();
  }
}

function addItem(item) {
  item.quantity += 1;
  updateCartDisplay();
}

function clearCart() {
  for (const item of orderItems) {
    item.quantity = 0;
  }
  updateCartDisplay();
  addCheeseburgerButton.focus();
}

clearCartButton.addEventListener("click", clearCart);
addCheeseburgerButton.addEventListener("click", () => addItem(cheeseburger));
addFriesButton.addEventListener("click", () => addItem(fries));
addDoubleCheeseburgerButton.addEventListener("click", () => addItem(doubleCheeseburger));
addGrilledChickenButton.addEventListener("click", () => addItem(grilledChicken));
document.querySelector("#add-tater-tots").addEventListener("click", () => addItem(taterTots));
document.querySelector("#add-chicken-tenders").addEventListener("click", () => addItem(chickenTenders));

const gravyChoice = document.querySelector("#gravy-choice");
document.querySelector("#biscuits-order").addEventListener("submit", (event) => {
  event.preventDefault();
  addItem(biscuitsByGravy[gravyChoice.value]);
});

function connectShakeForm(flavor, itemsBySize) {
  const form = document.querySelector(`#${flavor}-order`);
  const sizeSelect = form.querySelector("select");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    addItem(itemsBySize[sizeSelect.value]);
  });
}

connectShakeForm("oreo", oreoBySize);
connectShakeForm("chocolate", chocolateBySize);
connectShakeForm("vanilla", vanillaBySize);

restoreCart();
updateCartDisplay();
