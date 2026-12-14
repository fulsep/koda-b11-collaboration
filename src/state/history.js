import { state } from "./index.js";
import { input } from "@inquirer/prompts";
import { exportReceiptToTxt } from "../screens/receipt.js";

// Live orders keep their 3-digit range; on a collision the next free number is used.
export function addHistory(trx) {
  const usedNumbers = new Set(state.history.map((order) => order.orderNo));

  let orderNo = trx.orderNo;
  while (usedNumbers.has(orderNo)) {
    orderNo = orderNo === 999 ? 100 : orderNo + 1;
  }

  const stored = { ...trx, orderNo };
  state.history.push(stored);
  return stored;
}

export async function searchHistory(orderNo) {
  const trx = state.history.find(
    (order) => String(order.orderNo) === String(orderNo).trim(),
  );

  if (!trx) {
    return {
      screen: "history",
      data: {},
      message: `Order number ${orderNo} not found in history.`,
    };
  }

  console.log(`\n[✓] Receipt no ${orderNo} printed successfully.`);
  await input({ message: "Press Enter to continue..." });
  return exportReceiptToTxt(trx);
}