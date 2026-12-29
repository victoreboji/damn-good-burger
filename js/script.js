import { createCart } from "./cart.mjs";
import { connectReservationDemo } from "./reservation.mjs";

const cart = createCart();
const main = document.querySelector("main");
const list = document.querySelector("#cart-list");
const countText = document.querySelector("#cart-count");
const navCount = document.querySelector("#nav-cart-count");
const subtotal = document.querySelector("#cart-subtotal");
const empty = document.querySelector("#cart-empty");
const feedback = document.querySelector("#cart-feedback");
const clearButton = document.querySelector("#clear-cart");
const firstAddButton = main.querySelector("[data-add-item]");
const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function quantityButton(item, action, symbol, label) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.cartItem = item.id;
  button.dataset.cartAction = action;
  button.textContent = symbol;
  button.setAttribute("aria-label", `${label} one ${item.name}`);
  return button;
}

function renderCart(message) {
  const active = document.activeElement;
  const focusKey = list.contains(active) ? active.dataset : null;
  const { rows, count, totalCents } = cart.summary();
  const itemsLabel = `${count} ${count === 1 ? "item" : "items"}`;
  const totalLabel = dollars.format(totalCents / 100);

  list.replaceChildren(...rows.map(item => {
    const row = document.createElement("li");
    row.append(
      `${item.name} × ${item.quantity} — ${dollars.format(item.lineCents / 100)} `,
      quantityButton(item, "minus", "−", "Remove"),
      " ",
      quantityButton(item, "plus", "+", "Add")
    );
    return row;
  }));
  countText.textContent = `Cart: ${itemsLabel}`;
  navCount.textContent = String(count);
  subtotal.textContent = `Subtotal: ${totalLabel}`;
  list.hidden = count === 0;
  empty.hidden = count > 0;
  clearButton.hidden = count === 0;

  if (focusKey) {
    const replacement = [...list.querySelectorAll("button")].find(button =>
      button.dataset.cartItem === focusKey.cartItem && button.dataset.cartAction === focusKey.cartAction
    );
    (replacement ?? list.querySelector("button") ?? firstAddButton).focus();
  }

  if (message) feedback.textContent = `${message} Cart: ${itemsLabel}. Subtotal: ${totalLabel}.`;
}

function changeCart(id, delta, message) {
  const error = cart.change(id, delta);
  if (error) {
    feedback.textContent = error;
    return;
  }
  renderCart(message);
}

// Clicks bubble to main, including clicks on buttons created during rendering.
main.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  if (button === clearButton) {
    cart.clear();
    renderCart("Cart cleared.");
    firstAddButton.focus();
  } else if (button.dataset.addItem) {
    changeCart(button.dataset.addItem, 1, "Item added.");
  } else if (list.contains(button)) {
    const { cartItem, cartAction } = button.dataset;
    if (cartAction === "plus") changeCart(cartItem, 1, "Item added.");
    if (cartAction === "minus") changeCart(cartItem, -1, "Item removed.");
  }
});

main.addEventListener("submit", (event) => {
  const form = event.target;
  const product = form.dataset.cartProduct;
  if (!product) return;
  event.preventDefault();

  const selection = form.querySelector("select");
  if (!selection.value) {
    selection.reportValidity();
    return;
  }
  changeCart(`${product}-${selection.value}`, 1, "Item added.");
});

renderCart();
connectReservationDemo();
