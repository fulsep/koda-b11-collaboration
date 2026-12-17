import { input, search, Separator } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { displayBanner } from "../utils/display.js";
import { cartBanner } from "../state/shared.js";

export async function historyScreen(data) {
  const backToMenu = "__back_to_main_menu__";

  if (data.message) {
    console.log(`\n${data.message}`);
  }

  displayBanner();
  cartBanner();

  console.log("");
  console.log("╔═══════════════════════════════════════════════════════╗");
  console.log("║                                                       ║");
  console.log("║                    ORDER HISTORY                      ║");
  console.log("║                 ───────────────────                   ║");
  console.log("║              Your Previous Transactions               ║");
  console.log("║                                                       ║");
  console.log("╠═══════════════════════════════════════════════════════╣");

  // Empty state
  if (state.history.length === 0) {
    console.log("║                                                       ║");
    console.log("║                  No Orders Found                      ║");
    console.log("║                                                       ║");
    console.log("║          You haven't placed any orders yet.           ║");
    console.log("║          Your orders will appear here!                ║");
    console.log("║                                                       ║");
    console.log("╚═══════════════════════════════════════════════════════╝");

    await input({
      message: "Press Enter to return to the main menu...",
    });

    return {
      screen: "main",
      data: {},
      message: "",
    };
  }

  console.log("║                                                       ║");
  console.log(`║  Total Orders: ${String(state.history.length).padEnd(37)}  ║`);
  console.log("║                                                       ║");
  console.log("╠═══════════════════════════════════════════════════════╣");
  console.log("║                    RECENT ORDERS                      ║");
  console.log("╠═══════════════════════════════════════════════════════╣");
  console.log("║                                                       ║");
  console.log("║  Search your order by order number or customer name.  ║");
  console.log("║                                                       ║");
  console.log("╚═══════════════════════════════════════════════════════╝");

  const orderNo = await search({
    message: "Select an order:",
    pageSize: 10,
    source: async (term = "") => {
      const query = term.trim().toLowerCase();

      const matchingOrders = state.history
        .filter((order) =>
          `${order.orderNo} ${order.customer}`.toLowerCase().includes(query),
        )
        .map((order) => ({
          name: [
            `#${order.orderNo}`.padEnd(12),
            String(order.customer).padEnd(20),
            `Rp ${order.total}`.padEnd(14),
            String(order.time).padEnd(19),
          ].join("  |  "),
          value: order.orderNo,
        }));

      const header = [
        "No Order".padEnd(14),
        "Name".padEnd(22),
        "Price".padEnd(16),
        "Date".padEnd(19),
      ].join(" | ");

      return [
        new Separator("-".repeat(header.length)),
        new Separator(header),
        new Separator("-".repeat(header.length)),
        ...matchingOrders,
        new Separator("-".repeat(header.length)),
        { name: "← Back to Main Menu", value: backToMenu },
      ];
    },
  });

  if (orderNo === backToMenu) {
    return {
      screen: "main",
      data: {},
      message: "",
    };
  }

  return {
    screen: "receipt",
    data: { orderNo },
    message: "",
  };
}
