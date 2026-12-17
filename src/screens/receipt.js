import { input, select } from "@inquirer/prompts";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { state } from "../state/index.js";
import { cartBanner } from "../state/shared.js";
import { displayBanner } from "../utils/display.js";
import { dateTimeFormat, formatRupiah } from "../utils/format.js";



export function printReceipt(trx) {
  displayBanner();
  cartBanner();
  console.log("");
  const orderNo = `#${trx.orderNo}`;
  const method = trx.paymentMethod || "Cash";
  console.log(" ┌────────────────────────────────────────────────────────┐");
  console.log(" │                    McDonald's Cibubur                  │");
  console.log(" ├────────────────────────────────────────────────────────┤");
  console.log(` │ No. Pesanan : ${orderNo.padEnd(40)} │`);
  console.log(` │ Kode Struk  : ${String(trx.code).padEnd(40)} │`);
  console.log(` │ Waktu       : ${String(dateTimeFormat(trx.time)).padEnd(40)} │`);
  console.log(` │ Pemesan     : ${String(trx.customer).padEnd(40)} │`);
  console.log(` │ Metode Bayar: ${String(method).padEnd(40)} │`);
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
  if (!trx.promo) {
    console.log(" ├────────────────────────────────────────────────────────┤");
    console.log(
      ` │ Order Total     :${formatRupiah(trx.subtotal).padStart(37)} │`,
    );

    console.log(` │ PB1 10%         :${formatRupiah(trx.tax).padStart(37)} │`);
    console.log(` │ TOTAL Payment   :${formatRupiah(trx.total).padStart(37)} │`);
    console.log(` │ Cash            :${formatRupiah(trx.pay).padStart(37)} │`);
    console.log(` │ Change          :${formatRupiah(trx.change).padStart(37)} │`);
    console.log(" ├────────────────────────────────────────────────────────┤");
    console.log(" │        Thank you for visiting and ordering our         │");
    console.log(" │              menu at McDonald's Cibubur                │");
    console.log(" └────────────────────────────────────────────────────────┘");
  } else {
    console.log(" ├────────────────────────────────────────────────────────┤");
    console.log(
      ` │ Order Total     :${formatRupiah(trx.subtotal).padStart(37)} │`,
    );

    console.log(` │ PB1 10%         :${formatRupiah(trx.tax).padStart(37)} │`);
    console.log(` │ Promo Code      :${(trx.promo || "-").padStart(37)} │`);
    console.log(` │ Discount        :${formatRupiah(trx.discount).padStart(37)} │`);
    console.log(` │ TOTAL Payment   :${formatRupiah(trx.total).padStart(37)} │`);
    console.log(` │ Cash            :${formatRupiah(trx.pay).padStart(37)} │`);
    console.log(` │ Change          :${formatRupiah(trx.change).padStart(37)} │`);
    console.log(" ├────────────────────────────────────────────────────────┤");
    console.log(" │        Thank you for visiting and ordering our         │");
    console.log(" │              menu at McDonald's Cibubur                │");
    console.log(" └────────────────────────────────────────────────────────┘");
  }
}


export async function receiptScreen(data) {
  const trx = state.history.find((order) => order.orderNo === data.orderNo);
  if (!trx) {
    throw new Error(`Order ${data.orderNo} was not found in history.`);
  }

  printReceipt(trx);

  const printed = await select({
    message: "Would you like to save the receipt to a text file?",
    choices: [
      { name: "Yes", value: "yes" },
      { name: "No", value: "no" },
    ],
  });

  if (printed === "yes") {
    const savedPath = await exportReceiptToTxt(trx);
    console.log(`\n[✓] Receipt saved to: ${savedPath}`);
    await input({
      message: "Press Enter to continue...",
    });
    return {
      screen: "main",
      data: {},
      message: "Receipt saved successfully.",
    };
  }

  return {
    screen: "main",
    data: {},
    message: "Receipt was not saved.",
  };
}

async function exportReceiptToTxt(trx) {
  const orderNo = `#${trx.orderNo}`;
  const cleanCode = String(trx.code).replace(/\s+/g, "-");
  const totalQty = trx.items.reduce((sum, item) => sum + item.amount, 0);
  const method = trx.paymentMethod || "Cash";

  const lines = [
    "====================================================",
    "                 McDONALD'S CIBUBUR                 ",
    "====================================================",
    `Order No.    : ${orderNo}`,
    `Receipt Code : ${cleanCode}`,
    `Date & Time  : ${trx.time}`,
    `Customer     : ${trx.customer}`,
    `Payment Method : ${method}`,
    "----------------------------------------------------",
    "ORDER ITEMS                                 SUBTOTAL",
    "----------------------------------------------------",
  ];

  trx.items.forEach((item, index) => {
    const subtotal = formatRupiah(item.price * item.amount);
    const detail = `   ${item.amount} x ${formatRupiah(item.price)}`;
    lines.push(`${index + 1}. ${item.name}`);
    lines.push(`${detail.padEnd(36)}${subtotal.padStart(16)}`);
  });

  lines.push(
    "----------------------------------------------------",
    `Subtotal (${totalQty} ${totalQty > 1 ? "Items" : "Item"})`.padEnd(36) +
    formatRupiah(trx.subtotal).padStart(16),
    `${"Tax / PB1 (10%)".padEnd(36)}${formatRupiah(trx.tax).padStart(16)}`,
  );
  if (trx.promo) {
    lines.push(
      `${"Promo Code".padEnd(36)}${String(trx.promo).padStart(16)}`,
      `${"Discount".padEnd(36)}${`-${formatRupiah(trx.discount)}`.padStart(16)}`,
    );
  }
  lines.push(
    "====================================================",
    `${"TOTAL PAYMENT".padEnd(36)}${formatRupiah(trx.total).padStart(16)}`,
    `${method.padEnd(36)}${formatRupiah(trx.pay).padStart(16)}`, `${"Change".padEnd(36)}${formatRupiah(trx.change).padStart(16)}`,
    "====================================================",
    "    Thank you for visiting and ordering with us!    ",
    "    Please keep this receipt as proof of payment    ",
    "====================================================",
  );

  const folderName = "receipts";
  await mkdir(folderName, { recursive: true });

  const filePath = path.join(
    folderName,
    `receipt-${trx.orderNo}-${cleanCode}.txt`,
  );
  await writeFile(filePath, `${lines.join("\n")}\n`, "utf8");

  return filePath;
}

export { exportReceiptToTxt };

