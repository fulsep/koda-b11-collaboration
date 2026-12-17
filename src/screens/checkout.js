import { confirm, input, select } from "@inquirer/prompts";
import { clearCart } from "../state/cart.js";
import { printCheckout } from "../state/checkout.js";
import { addHistory } from "../state/history.js";
import { state } from "../state/index.js";
import { clearCart } from "../state/cart.js";
import { addHistory } from "../state/history.js";
import { findPromo } from "../state/promo.js";
import { printCheckout } from "../state/checkout.js";
import { addHistory } from "../state/history.js";
import { state } from "../state/index.js";
import { findPromo } from "../state/promo.js";
import { clearScreen } from "../utils/display.js";
import { dateTimeFormat } from "../utils/format.js";


const rateTax = 0.1;

const calculateTotals = (subTotalOrder, discount = 0) => {
  const taxBase = subTotalOrder - discount;
  const tax = Math.round(taxBase * rateTax);
  return { tax, grandTotal: taxBase + tax };
};

export async function checkoutScreen(data) {
  if (data.message) {
    console.log(`\n${data.message}`);
  }

  const subTotalOrder = state.cart.reduce(
    (total, item) => total + item.subtotal,
    0
  );

  const initialTotals = calculateTotals(subTotalOrder);
  printCheckout(
    subTotalOrder,
    initialTotals.tax,
    initialTotals.grandTotal
  );

  const ok = await confirm({ message: "Confirm Payment?" });
  if (!ok) {
    return {
      screen: "cart",
      data: {},
      message: "Checkout cancelled."
    };
  }

  const promoCode = await input({
    message: `Enter promo code (press Enter to skip, type "cancel" to cancel): `,
    validate: (value) => {
      if (
        value.trim().toLowerCase() === "cancel" ||
        !value.trim() ||
        findPromo(value)
      ) {
        return true;
      }
      return "Promo code is not valid.";
    }
  });

  if (promoCode.trim().toLowerCase() === "cancel") {
    return { screen: "main", data: {}, message: "" };
  }
  const promo = findPromo(promoCode);

  let discount = 0;
  let { tax, grandTotal } = initialTotals;

  if (promo) {
    discount = Math.round((subTotalOrder * promo.percent) / 100);
    ({ tax, grandTotal } = calculateTotals(subTotalOrder, discount));

    // Replace the summary with the totals after the promo is applied.
    clearScreen();
    printCheckout(subTotalOrder, tax, grandTotal, promo, discount);
  }

  const ok = await confirm({ message: "Confirm Payment?" });
  if (!ok) {
    return {
      screen: "cart",
      data: {},
      message: "Checkout cancelled."
    };
  }

  const customerName = await input({
    message: `Please enter customer name (type "cancel" to cancel): `,
    validate: (value) => {
      if (!value.trim()) {
        return "Customer name cannot be empty!";
      }
      return true;
    }
  });

  if (customerName === "cancel") {
    return { screen: "checkout", data: {}, message: "" };
  }

  const paymentMethod = await select({
    message: "Select payment method:",
    choices: [
      { name: "Cash", value: "Cash" },
      { name: "QRIS", value: "QRIS" },
      { name: "Debit Card", value: "Debit Card" },
      { name: "E-Wallet (GoPay / OVO / Dana)", value: "E-Wallet" }
    ]
  });

  let pay = grandTotal;
  if (paymentMethod === "Cash") {
    const payInput = await input({
      message: `Please enter payment amount (type "cancel" to cancel): `,
      validate: (value) => {
        const trimmed = value.trim();
        if (trimmed.toLowerCase() === "cancel") {
          return true;
        }
        const amount = Number(trimmed);
        if (!trimmed || !Number.isFinite(amount)) {
          return "Payment amount must be a number!";
        }
        if (amount < grandTotal) {
          return `Payment amount must be at least Rp.${grandTotal}!`;
        }
        return true;
      }
    });

    if (payInput.trim().toLowerCase() === "cancel") {
      return { screen: "checkout", data: {}, message: "" };
    }

    pay = Number(payInput.trim());
  }

  const change = pay - grandTotal;
  const trx = {
    orderNo: Math.floor(100 + Math.random() * 900),
    code: `MCD  ${Date.now().toString().slice(-6)}`,
    // time: new Date().toLocaleString("id-ID"),
    time: dateTimeFormat(new Date()),
    customer: customerName.trim(),
    paymentMethod,
    items: state.cart.map(({ menu, jumlah }) => ({
      name: menu.name,
      price: menu.price,
      amount: jumlah
    })),
    subtotal: subTotalOrder,
    discount,
    promo: promo ? promo.code : null,
    tax,
    total: grandTotal,
    pay,
    change
  };

  const { orderNo } = addHistory(trx);
  clearCart();

  await input({
    message: "Payment Successfull, Press Enter to continue....",
  })

  return {
    screen: "receipt",
    data: { orderNo },
    message: ""
  };
}
