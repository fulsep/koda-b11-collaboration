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
    note: note || "",
  };
  state.cart.push(newEntry);
  return newEntry;
}

export function reorderItems(trx) {
  trx.items.forEach((item) => {
    addItem({ name: item.name, price: item.price }, item.amount);
  });
  return state.cart;
}

export async function clearCart() {
  const choice = await select({
    message: "Are you sure?:",
    choices: [
      { name: "Yes", value: "yes" },
      { name: "Cancel", value: "no" },
    ],
  });
  if (choice === "no") {
    return { screen: "cart", data: {}, message: "" };
  }
  state.cart = [];
}
