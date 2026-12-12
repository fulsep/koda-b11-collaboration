import readline from "node:readline/promises";
import verifyUserInput from "./utils/verification.js";
import displayHistory from "./menu/history.js";
import cart from "./menu/cart.js";
import { menuCategories} from "./data/items.js";
import exitMenu from "./utils/exit.js";
import { categories } from "./menu/main.js";

export const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function prompt(question) {
  const res = await rl.question(question);
  return res.trim();
}

export function separateWords(str) {
  const upperChar = str.slice(0, 1).toUpperCase() + str.slice(1)
  return upperChar.replace(/([a-z])([A-Z])/g, "$1 $2");
}

async function ask(question) {
  const res = await rl.question(question);
  return res.trim();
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

  const answer = await prompt("Choose option: ");
  const selection = verifyUserInput.menuOption(answer, 1, 4);

  switch (selection) {
    case 1:
      await categories(menuCategories,prompt,ask);
      break;
    case 2:
      await cart(cartItems, prompt);
      break;
    case 3:
      displayHistory();
      break;
    case 4:
      start = false;
      exitMenu();
      break;
    default:
      console.log("Option is not available!");
      break;
  }
} while (start);
