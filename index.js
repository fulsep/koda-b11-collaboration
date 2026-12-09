import readline from "node:readline/promises";
import verifyUserInput from "./utils/verification.js";
import exit from "./utils/exit.js";
import history from "./menu/history.js";
import cart from "./menu/cart.js";
import { menuCategories, cartItems, historyOrder } from "./data/items.js";
import exitMenu from "./utils/exit.js";
import { menuSelection } from "./menu/main.js";

export const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function prompt(question) {
  const res = await rl.question(question);
  return parseInt(res.trim());
}

let start = true;

do {
  console.log("");
  console.log("  ====================== ");
  console.log(" |         McD          │");
  console.log(" |======================|");
  console.log(" │  1. Menu List        │");
  console.log(" │  2. Shopping Cart    │");
  console.log(" │  3. Order History    │");
  console.log(" │  4. Exit             │");
  console.log("  ====================== ");

  let selection = await prompt("Choose option: ");

  switch (selection) {
    case 1:
      await menuSelection();
      break;
    case 2:
      const result = await cart(cartItems, prompt, rl);
      if (result === "exit") {
        start = false;
        exit(rl);
      }
      break;
    case 3:
      history(historyOrder);
      break;
    case 4:
      exitMenu();
      break;
    default:
      console.log("Option is not available!");
      break;
  }
} while (start);
