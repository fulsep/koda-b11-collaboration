import { input, search } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { displayBanner } from "../utils/display.js";
import { cartBanner } from "../state/shared.js";

export async function historyScreen(data) {
  if (data.message) {
    console.log(`\n${data.message}`);
  }
  displayBanner();
  cartBanner();
  console.log("");
  console.log("┌───────────────────────────────────────────────────────┐");
  console.log("│                     ORDER HISTORY                     │");
  console.log("├───────────────────────────────────────────────────────┤");
  if (state.history.length === 0) {
    console.log("│      No order history yet, Please place your order    │");
    console.log("└───────────────────────────────────────────────────────┘");
  }

  if (state.history.length === 0) {
    await input({ message: "Press Enter to return to the main menu..." });
    return { screen: "main", data: {}, message: "" };
  }

  const backToMenu = "__back_to_main_menu__";
  const orderNo = await search({
    message: "Search by order number or customer:",
    source: async (term = "") => {
      const query = term.trim().toLowerCase();
      const matchingOrders = state.history
        .filter((order) =>
          `${order.orderNo} ${order.customer}`.toLowerCase().includes(query),
        )
        .map((order) => ({
          name: `#${order.orderNo} | ${order.customer} | ${order.total} | ${order.time}`,
          value: order.orderNo,
        }));

      return [
        ...matchingOrders,
        { name: "Back to main menu", value: backToMenu },
      ];
    },
  });
  console.log("AAAAAAA", orderNo)

  if (orderNo === backToMenu) {
    return { screen: "main", data: {}, message: "" };
  }

  return { screen: "historyd", data: { orderNo }, message: "" };
}
