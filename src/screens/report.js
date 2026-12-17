import { input, select } from "@inquirer/prompts";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { state } from "../state/index.js";
import { cartBanner } from "../state/shared.js";
import { displayBanner } from "../utils/display.js";
import { dateTimeFormat, formatRupiah } from "../utils/format.js";

export async function exportReportToTxt(report) {
  const now = dateTimeFormat(new Date());
  const fileStamp = now.replace(/[:\s]/g, "-");

  const lines = [
    "====================================================",
    "          McDONALD'S CIBUBUR - SALES REPORT         ",
    "====================================================",
    `Tanggal Cetak      : ${now}`,
    "----------------------------------------------------",
    `Total Transaksi    : ${report.totalTrx}`,
    `Total Item Terjual : ${report.totalQty} pcs`,
    `Gross Sales        : ${formatRupiah(report.gross)}`,
    `Total Diskon       : -${formatRupiah(report.discount)}`,
    `PB1 (10%)          : ${formatRupiah(report.tax)}`,
    `Net Revenue        : ${formatRupiah(report.net)}`,
    "----------------------------------------------------",
    "PER METODE PEMBAYARAN",
    "----------------------------------------------------",
  ];

  for (const [method, total] of Object.entries(report.byMethod)) {
    lines.push(`${method.padEnd(19)}: ${formatRupiah(total)}`);
  }

  lines.push(
    "----------------------------------------------------",
    "PER TANGGAL",
    "----------------------------------------------------",
  );

  for (const [tgl, info] of Object.entries(report.byDate)) {
    lines.push(`${`${tgl} (${info.count} trx)`.padEnd(19)}: ${formatRupiah(info.net)}`);
  }

  lines.push("====================================================");

  await mkdir("reports", { recursive: true });
  const filePath = path.join("reports", `report-${fileStamp}.txt`);
  await writeFile(filePath, `${lines.join("\n")}\n`, "utf8");
  return filePath;
}

export async function reportScreen() {
  displayBanner();
  cartBanner();

  const history = state.history;
  console.log("");
  console.log(" ┌────────────────────────────────────────────────────────┐");
  console.log(" │                      SALES REPORT                      │");
  console.log(" ├────────────────────────────────────────────────────────┤");

  if (history.length === 0) {
    console.log(" │              Belum ada data penjualan.                 │");
    console.log(" └────────────────────────────────────────────────────────┘");
    await input({ message: "Press Enter to return to Main Menu..." });
    return { screen: "main", data: {}, message: "" };
  }

  let gross = 0;
  let discount = 0;
  let tax = 0;
  let net = 0;
  let totalQty = 0;
  const byMethod = {};
  const byDate = {};

  history.forEach((trx) => {
    gross += trx.subtotal || 0;
    discount += trx.discount || 0;
    tax += trx.tax || 0;
    net += trx.total || 0;

    trx.items.forEach((item) => {
      totalQty += item.amount || 0;
    });

    const method = trx.paymentMethod || "Cash";
    byMethod[method] = (byMethod[method] || 0) + trx.total;

    const tgl = trx.time.split(" ")[0];
    if (!byDate[tgl]) {
      byDate[tgl] = { count: 0, net: 0 };
    }
    byDate[tgl].count += 1;
    byDate[tgl].net += trx.total;
  });

  const report = { totalTrx: history.length, totalQty, gross, discount, tax, net, byMethod, byDate };

  console.log(` │ Total Transaksi    : ${String(report.totalTrx).padStart(33)} │`);
  console.log(` │ Total Item Terjual : ${`${totalQty} pcs`.padStart(33)} │`);
  console.log(` │ Gross Sales        : ${formatRupiah(gross).padStart(33)} │`);
  console.log(` │ Total Diskon       : ${`-${formatRupiah(discount)}`.padStart(33)} │`);
  console.log(` │ PB1 (10%)          : ${formatRupiah(tax).padStart(33)} │`);
  console.log(` │ Net Revenue        : ${formatRupiah(net).padStart(33)} │`);
  console.log(" ├────────────────────────────────────────────────────────┤");
  console.log(" │ PER METODE PEMBAYARAN                                  │");
  for (const [method, total] of Object.entries(byMethod)) {
    console.log(` │ ${method.padEnd(19)}: ${formatRupiah(total).padStart(33)} │`);
  }
  console.log(" ├────────────────────────────────────────────────────────┤");
  console.log(" │ PER TANGGAL                                            │");
  for (const [tgl, info] of Object.entries(byDate)) {
    console.log(` │ ${`${tgl} (${info.count} trx)`.padEnd(19)}: ${formatRupiah(info.net).padStart(33)} │`);
  }
  console.log(" └────────────────────────────────────────────────────────┘");

  const action = await select({
    message: "Choose an option:",
    choices: [
      { name: "Export ke .txt", value: "export" },
      { name: "Back", value: "main" },
    ],
  });

  if (action === "export") {
    const filePath = await exportReportToTxt(report);
    console.log(`\nReport disimpan di: ${filePath}`);
    await input({ message: "Press Enter to continue..." });
    return { screen: "main", data: {}, message: "Report berhasil diexport." };
  }

  return { screen: "main", data: {}, message: "" };
}
