import { state } from "./index.js";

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