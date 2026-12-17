import { state } from "./index.js";
import { cartBanner } from "./shared.js";
import { select } from "@inquirer/prompts";

cartBanner();
export function addItem(item, quantity, note) {
  const exist = state.cart.find((cartItem) => cartItem.menu.name === item.name);
  if (exist) {
    exist.jumlah += quantity;
    exist.subtotal = exist.jumlah * item.price;
    exist.note = note || "";
    return exist;
  }

  const newEntry = {
    menu: item,
    jumlah: quantity,
    subtotal: item.price * quantity,
    note: note || ""
  };
  state.cart.push(newEntry);
  return newEntry;
}

export function updateItemQuantity(entry, newQuantity) {
  if (newQuantity <= 0) {
    const index = state.cart.indexOf(entry);
    state.cart.splice(index, 1);
    return { removed: true, entry };
  }

  entry.jumlah = newQuantity;
  entry.subtotal = entry.jumlah * entry.menu.price;
  return { removed: false, entry };
}

export async function clearCart(choice = undefined) {
  if (choice === undefined) {
    choice = await select({
      message: "Cart will be cleared. Are you sure?:",
      choices: [
        { name: "Yes", value: "yes" },
        { name: "Cancel", value: "no" }
      ]
    });
    if (choice === "no") {
      return { screen: "cart", data: {}, message: "" };
    }
  }
  state.cart = [];
}
