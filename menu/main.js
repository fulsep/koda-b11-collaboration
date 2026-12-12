import verifyUserInput from "../utils/verification.js";
import { cartItems, menuCategories } from "../data/items.js";

function formatRupiah(num, { withDecimal = false } = {}) {
  const value = Number(num);

  if (num === null || num === undefined || num === "" || Number.isNaN(value)) {
    return " Rp.0";
  }

  const isNegative = value < 0;
  const formattedNumber = new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: withDecimal ? 2 : 0,
    maximumFractionDigits: withDecimal ? 2 : 0,
  }).format(Math.abs(value));

  return ` ${isNegative ? "-" : ""}Rp.${formattedNumber}`;
}

function separateCamelCase(str) {
  let upperChar = str.slice(0, 1).toUpperCase() + str.slice(1);
  return upperChar.replace(/([a-z])([A-Z])/, "$1 $2");
}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const clearScreen = () => {
  console.clear();
  process.stdout.write("\x1b[3J\x1b[2J\x1b[H");
};

const addToCart = (obj, quantity) => {
  const exist = cartItems.find((item) => item.menu.name === obj.name);
  if (exist) {
    const idxCart = cartItems.findIndex((item) => item.menu.name === obj.name);
    cartItems[idxCart].jumlah += quantity;
    cartItems[idxCart].subtotal = cartItems[idxCart].jumlah * obj.price;
  } else {
    const newObj = {};
    newObj.menu = obj;
    newObj.jumlah = quantity;
    newObj.subtotal = obj.price * quantity;
    cartItems.push(newObj);
  }
};

const showMenu = (data) => {
  const category = Object.keys(data);
  const items = Object.values(data)[0];
  console.log(
    "=============== " +
      separateCamelCase(category.toString()) +
      " ===============\n",
  );
  items.forEach((item, index) => {
    console.log(index + 1 + ". " + item.name + " :" + formatRupiah(item.price));
  });
  console.log("0.   Kembali");
  console.log("\n=============================================");
  console.log("Ketik '0' atau 'keluar' untuk kembali ke main menu\n");
  // console.log(items)
};

//showMenu is expected as a function and data is an array ex. (menuCategories[index].key)
const menuSelection = async (data, userAnswer) => {
  let show = true;
  clearScreen();

  while (show) {
    showMenu(data);
    const [item] = Object.values(data);
    const answer = (await userAnswer("Pilih menu pilihan anda : "))
      .trim()
      .toLowerCase();

    if (answer === "0" || answer === "keluar") {
      show = false;
      clearScreen();
    } else {
      const itemSelect = item[verifyUserInput.menuItem(answer, item.length)];
      if (itemSelect) {
        const quan = await verifyUserInput.quantiy(userAnswer);
        if (quan) {
          addToCart(itemSelect, quan);
          console.log("\nBerhasil ditambahkan ke Keranjang");
          const cont = (
            await userAnswer("Do you want add another menu ? (yes/no) : ")
          )
            .trim()
            .toLowerCase();
          if (cont === "no" || cont === "n") {
            show = false;
          }
          clearScreen();
        } else {
          console.log("Jumlah tidak valid");
          await delay(1000);
          clearScreen();
        }
      } else {
        console.log("Invalid option");
        await delay(1000);
        clearScreen();
        continue;
      }
    }
  }
};



const formatCategoryLabel = (str) => {
  const spaced = str.replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  if (!spaced) return "";
  return spaced.charAt(0).toUpperCase() + spaced.slice(1).toLowerCase();
};

const categories = async (data, userAnswer) => {
  let show = true;

  while (show) {
    clearScreen();
    console.log("  ====================== ");
    console.log(" |         MENU         │");
    console.log(" |======================|");
    data.forEach((menuData, index) => {
      const [category] = Object.keys(menuData);
      console.log(`${index + 1}.${formatCategoryLabel(category)}`);
    });
    console.log(" │   0. Exit          │");
    console.log("  ====================== \n");

    const answer = parseInt(await userAnswer("Choose your category menu: "));
    switch (answer) {
      case 1:
        await menuSelection(data[0], userAnswer);
        break;
      case 2:
        await menuSelection(data[1], userAnswer);
        break;
      case 3:
        await menuSelection(data[2], userAnswer);
        break;
      case 4:
        await menuSelection(data[3], userAnswer);
        break;
      case 5:
        await menuSelection(data[4], userAnswer);
        break;
      case 6:
        await menuSelection(data[5], userAnswer);
        break;
      case 7:
        await menuSelection(data[6], userAnswer);
        break;
      case 8:
        await menuSelection(data[7], userAnswer);
        break;
      case 0:
        show = false;
        clearScreen();
        break;
      default:
        console.log("input tidak diterima");
        await delay(1000);
        clearScreen();
        break;
    }
  }
};

export { menuSelection, categories };