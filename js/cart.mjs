const storageKey = "damn-good-burger-cart";
export const maxQuantity = 99;

// Keep this order for restoring carts saved by the previous version.
const catalog = [
  ["cheeseburger", "Cheeseburger", 430],
  ["fries", "Fries", 320],
  ["double-cheeseburger", "Double Cheeseburger", 740],
  ["grilled-chicken", "Grilled Chicken Sandwich", 550],
  ["tater-tots", "Tater Tots", 300],
  ["chicken-tenders", "Chicken Tenders", 620],
  ["biscuits-white", "Biscuits and Gravy (White)", 645],
  ["biscuits-sausage", "Biscuits and Gravy (Sausage)", 645],
  ["biscuits-both", "Biscuits and Gravy (Both gravies)", 645],
  ["oreo-regular", "Oreo Shake (Regular)", 378],
  ["oreo-large", "Oreo Shake (Large)", 520],
  ["chocolate-regular", "Chocolate Shake (Regular)", 320],
  ["chocolate-large", "Chocolate Shake (Large)", 500],
  ["vanilla-regular", "Vanilla Shake (Regular)", 310],
  ["vanilla-large", "Vanilla Shake (Large)", 500]
];

export function createCart() {
  const items = new Map(catalog.map(([id, name, priceCents]) =>
    [id, { id, name, priceCents, quantity: 0 }]
  ));

  function restore() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      for (const [index, [id]] of catalog.entries()) {
        const quantity = Array.isArray(saved) ? saved[index] : saved?.[id];
        if (Number.isSafeInteger(quantity) && quantity > 0) {
          items.get(id).quantity = Math.min(quantity, maxQuantity);
        }
      }
    } catch {
      // The cart starts empty if browser storage is unavailable.
    }
  }

  function save() {
    try {
      const quantities = Object.fromEntries(
        [...items.values()].filter(item => item.quantity > 0).map(item => [item.id, item.quantity])
      );
      localStorage.setItem(storageKey, JSON.stringify(quantities));
    } catch {
      // The cart remains usable until the page reloads.
    }
  }

  function change(id, delta) {
    const item = items.get(id);
    if (!item || (delta !== 1 && delta !== -1)) return "Choose an available menu option.";
    const quantity = item.quantity + delta;
    if (quantity < 0) return "That item is already out of your cart.";
    if (quantity > maxQuantity) return `Limit of ${maxQuantity} per item.`;

    item.quantity = quantity;
    save();
    return null;
  }

  function summary() {
    const rows = [];
    let count = 0;
    let totalCents = 0;
    for (const item of items.values()) {
      if (item.quantity === 0) continue;
      const lineCents = item.quantity * item.priceCents;
      rows.push({ ...item, lineCents });
      count += item.quantity;
      totalCents += lineCents;
    }
    return { rows, count, totalCents };
  }

  function clear() {
    for (const item of items.values()) item.quantity = 0;
    save();
  }

  restore();
  return { change, summary, clear };
}
