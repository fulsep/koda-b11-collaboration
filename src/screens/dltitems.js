import { select, Separator } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { formatRupiah } from "../utils/format.js";

export async function deleteCartItems() {
  const answer = await select({
    message: "Choose an option:",
    choices: [
      ...state.cart.map((entry) => {
        return {
          name: `${entry.menu.name}. x ${entry.jumlah} = ${formatRupiah(entry.subtotal)}`,
          value: entry
        };
      }),
      new Separator(),
      { name: "Back", value: "back" }
    ]
  });
  if (answer === "back") {
    return { screen: "cart", data: {}, message: "" };
  }
  const choice = await select({
    message: "Cart Items will be deleted. Are you sure?:",
    choices: [
      { name: "Yes", value: "yes" },
      { name: "Cancel", value: "no" }
    ]
  });
  if (choice === "no") {
    return { screen: "cart", data: {}, message: "" };
  }
  const index = state.cart.indexOf(answer);
  state.cart.splice(index, 1);
}
