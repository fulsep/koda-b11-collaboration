import { select, Separator } from "@inquirer/prompts"
import { printReceipt } from "../screens/receipt.js"
import { state } from "./index.js";

export async function historydetail(orderNum) {
    const trx = state.history.find((order) => order.orderNo === orderNum.orderNo);
      if (!trx) {
        throw new Error(`Order ${orderNum.orderNo} was not found in history.`);
      }
    printReceipt(trx)

    const choice = await select({
        message: "Choose an option : ",
        choices: [
            {name : "Print Receipt ",value: "receipt"},
            {name : "Re-order Menu ", value: "checkout"},
            new Separator(),
            {name: "Back", value: null}
        ]
    })

    switch(choice){
        case "receipt":
            return { screen: "receipt", data: { orderNo: trx.orderNo }, message: "" }
        case "checkout":
            state.cart = trx.items.map((item) => ({
                menu: { name: item.name, price: item.price },
                jumlah: item.amount,
                subtotal: item.price * item.amount,
                note: "",
            }));
            return { screen: "checkout", data: {}, message: ""}
        case null:
            return { screen: "main", data: {}, message: ""}
        default:
            return { screen: "main", data: {}, message: ""}
    }
}