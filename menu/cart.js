import { addHistory } from "./history.js";
import { menuSelection } from "../menu/main.js";
import { menuCategories } from "../data/items.js";

export default async function cart(myCart, input) {
  console.log("");
  console.log("=========== CART ==========");
  const cartNew = myCart;

  if (cartNew.length === 0) {
    console.log("  ==== CART IS EMPTY === ");
    console.log(" ");
    console.log("  ====================== ");
    console.log(" |         MENU         │");
    console.log(" |======================|");
    console.log(" │  1. Dashboard        │");
    console.log(" │  2. Order            │");
    console.log("  ====================== ");

    let selection = Number(await input("Choose option: "));
    if (selection == 1) {
      return;
    } else if (selection == 2) {
      await menuSelection(menuCategories, input);
      await cart(myCart, input);
      return;
    } else {
      console.log("No option. Enter a valid choice!");
      await cart(myCart, input);
      return;
    }
  }

  cartNew.forEach(({ menu, jumlah, subtotal }) => {
    console.log("Nama :" + menu.name);
    console.log(" ");
    console.log("Price :" + menu.price);
    console.log(" ");
    console.log("Quantity :" + jumlah);
    console.log(" ");
    console.log("Subtotal :" + subtotal);
    console.log("----------------------");
  });

  await afterCart(myCart, input);
}

async function afterCart(myCart, input) {
  console.log("  ====================== ");
  console.log(" |         MENU         │");
  console.log(" |======================|");
  console.log(" │  1. Dashboard        │");
  console.log(" │  2. Order again      │");
  console.log(" │  3. Checkout         │");
  console.log("  ====================== ");

  const answer = await input("Pilihan kamu: ");
  const choice = Number(answer);

  if (choice == 1) {
    return;
  } else if (choice == 2) {
    await menuSelection(showMenu, menuCategories);
    await cart(myCart, input);
    return;
  } else if (choice == 3) {
    await checkOut(myCart, input);
    await cart(myCart, input);
    return;
  } else {
    console.log("Pilihan tidak ada. Masukkan pilihan yg sesuai!");
    await afterCart(myCart, input);
    return;
  }
}

function formatRupiah(num) {
  return "Rp. " + num.toLocaleString("id-ID");
}

async function checkOut(myCart, input) {
  console.log("\n========= CHECKOUT =========");

  const rateTax = 0.1;
  const subTotalOrder = myCart.reduce(
    (total, item) => total + item.subtotal,
    0,
  );
  const tax = Math.round(subTotalOrder * rateTax);
  const grandTotal = subTotalOrder + tax;

  myCart.forEach(({ menu, jumlah, subtotal }, index) => {
    console.log(
      `${index + 1}. ${menu.name} (${jumlah} x ${menu.price}) = ${formatRupiah(subtotal)}`,
    );
  });
  console.log("-------------------------------");
  console.log(`Total Belanja : ${formatRupiah(subTotalOrder)}`);
  console.log(`PB1 (10%)     : ${formatRupiah(tax)}`);
  console.log(`Total Bayar   : ${formatRupiah(grandTotal)}`);
  console.log("===============================\n");

  const confirm = await input("Konfirmasi pembayaran? (y/n): ");
  if (confirm.toLowerCase() === "y") {
    let nameCst = "";
    while (!nameCst) {
      nameCst = (await input("Masukkan nama customer: ")).trim();
      if (!nameCst) {
        console.log("\nNama customer tidak boleh kosong!");
      }
    }

    const pay = Number(await input("Masukkan uang pembayaran: "));

    if (isNaN(pay) || pay < grandTotal) {
      console.log("\n Uang tidak cukup atau input tidak valid!\n");
      await checkOut(myCart, input);
      return;
    }
    const change = pay - grandTotal;
    const trx = {
      orderNo: Math.floor(100 + Math.random() * 900),
      code: "MCD-" + Date.now().toString().slice(-6),
      time: new Date().toLocaleString("id-ID"),
      customer: nameCst,
      items: myCart.map(({ menu, jumlah }) => ({
        name: menu.name,
        price: menu.price,
        amount: jumlah,
      })),
      subtotal: subTotalOrder,
      tax: tax,
      total: grandTotal,
      pay: pay,
      change: change,
    };
    showReceipt(trx);
    addHistory(trx);
    myCart.length = 0;
  } else if (confirm.toLowerCase() === "n") {
    console.log("\nCheckout dibatalkan.\n");
    return;
  } else {
    console.log("\nPilihan tidak valid. Ketik 'y' atau 'n'.\n");
    await checkOut(myCart, input);
  }
}

function showReceipt(trx) {
  console.log("\n           McDonald's Cibubur");
  console.log("==============================================");
  console.log(`No. Pesanan : #${trx.orderNo}`);
  console.log(`Kode Struk  : ${trx.code}`);
  console.log(`Waktu       : ${trx.time}`);
  console.log(`Pemesan     : ${trx.customer}`);
  console.log("----------------------------------------------");

  trx.items.forEach((item, index) => {
    const totalItem = item.price * item.amount;
    console.log(`${index + 1}. ${item.name}`);
    console.log(
      `   ${item.amount}x @ ${formatRupiah(item.price)} = ${formatRupiah(totalItem)}`,
    );
  });

  console.log("----------------------------------------------");
  console.log(`Total Belanja   : ${formatRupiah(trx.subtotal)}`);
  console.log(`PB1 10%         : ${formatRupiah(trx.tax)}`);
  console.log(`TOTAL BAYAR     : ${formatRupiah(trx.total)}`);
  console.log(`Tunai           : ${formatRupiah(trx.pay)}`);
  console.log(`Kembalian       : ${formatRupiah(trx.change)}`);
  console.log("\n     Terima kasih telah berkunjung ke McDonald's\n");
}
