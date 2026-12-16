import { select, confirm } from "@inquirer/prompts";
import { state } from "../state/index.js";
import { formatRupiah } from "../utils/format.js";
import { displayBanner } from "../utils/display.js";
import { cartBanner } from "../state/shared.js";
import { reorderItems } from "../state/cart.js";

function printOrderDetail(trx) {
  displayBanner();
  cartBanner();
  console.log("");
  const orderNo = `#${trx.orderNo}`;
  console.log(" ┌────────────────────────────────────────────────────────┐");
  console.log(" │                   ORDER DETAIL                        │");
  console.log(" ├────────────────────────────────────────────────────────┤");
  console.log(` │ No. Pesanan : ${orderNo.padEnd(40)} │`);
  console.log(` │ Kode Struk  : ${String(trx.code).padEnd(40)} │`);
  console.log(` │ Waktu       : ${String(trx.time).padEnd(40)} │`);
  console.log(` │ Pemesan     : ${String(trx.customer).padEnd(40)} │`);
  console.log(" ├────────────────────────────────────────────────────────┤");

  trx.items.forEach((item, index) => {
    const totalItem = item.price * item.amount;
    const formattedStr = `${item.amount}x @ ${formatRupiah(item.price)}`;
    console.log(
      ` │ ${(index + 1).toString().padStart(2)}. ${item.name.padEnd(50)} │`,
    );
    console.log(
      ` │     ${formattedStr.padEnd(36)}${formatRupiah(totalItem).padStart(14)} │`,
    );
  });

  console.log(" ├────────────────────────────────────────────────────────┤");
  console.log(
    ` │ Order Total     :${formatRupiah(trx.subtotal).padStart(37)} │`,
  );
  if (trx.promo) {
    console.log(` │ Promo Code      :${String(trx.promo).padStart(37)} │`);
    console.log(
      ` │ Discount        :${formatRupiah(trx.discount).padStart(37)} │`,
    );
  }
  console.log(` │ PB1 10%         :${formatRupiah(trx.tax).padStart(37)} │`);
  console.log(` │ TOTAL Payment   :${formatRupiah(trx.total).padStart(37)} │`);
  console.log(` │ Cash            :${formatRupiah(trx.pay).padStart(37)} │`);
  console.log(` │ Change          :${formatRupiah(trx.change).padStart(37)} │`);
  console.log(" └────────────────────────────────────────────────────────┘");
}

export async function orderDetailScreen(data) {
  const trx = state.history.find((order) => order.orderNo === data.orderNo);
  if (!trx) {
    throw new Error(`Order ${data.orderNo} was not found in history.`);
  }

  printOrderDetail(trx);

  const choice = await select({
    message: "Choose an option:",
    choices: [
      { name: "Reorder", value: "reorder" },
      { name: "View Receipt", value: "receipt" },
      { name: "Back to History", value: "history" },
    ],
  });

  if (choice === "reorder") {
    if (state.cart.length > 0) {
      const ok = await confirm({
        message:
          "Your current cart items will be removed. Continue reorder anyway?",
      });
      if (!ok) {
        return {
          screen: "orderdetail",
          data: { orderNo: trx.orderNo },
          message: "",
        };
      }
      state.cart = [];
    }

    reorderItems(trx);
    return { screen: "checkout", data: {}, message: "" };
  }

  if (choice === "receipt") {
    return { screen: "receipt", data: { orderNo: trx.orderNo }, message: "" };
  }

  return { screen: "history", data: {}, message: "" };
}
