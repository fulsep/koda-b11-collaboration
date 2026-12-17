import { select } from "@inquirer/prompts";
import { analyticsScreen } from "./src/screens/analytics.js";
import { cartScreen } from "./src/screens/cart.js";
import { categoryScreen } from "./src/screens/category.js";
import { checkoutScreen } from "./src/screens/checkout.js";
import { historyScreen } from "./src/screens/history.js";
import { itemScreen } from "./src/screens/item.js";
import { mainScreen } from "./src/screens/main.js";
import { receiptScreen } from "./src/screens/receipt.js";
import { recommendationScreen } from "./src/screens/recommendation.js";
import { analyticsScreen } from "./src/screens/analytics.js";
import { historydetail} from "./src/state/historydetail.js"
import { reportScreen } from "./src/screens/report.js";
import { state } from "./src/state/index.js";
import fetchMenuCategories from "./src/state/menu.js";
import { clearScreen, displaySpinner } from "./src/utils/display.js";
import exitMenu from "./src/utils/exit.js";

const screens = {
  main: mainScreen,
  category: categoryScreen,
  item: itemScreen,
  cart: cartScreen,
  checkout: checkoutScreen,
  receipt: receiptScreen,
  history: historyScreen,
  recommendation: recommendationScreen,
  analytics: analyticsScreen,
  historyd: historydetail
  report: reportScreen,
};

const loadApp = async function () {
  try {
    const spinner = await displaySpinner();
    if (spinner) {
      spinner.stop();
      state.menu = await fetchMenuCategories();
    }

    let next = { screen: "main", data: {}, message: "" };
    while (next.screen !== "exit") {
      clearScreen();
      next = await screens[next.screen]({
        ...next.data,
        message: next.message,
      });
    }
    exitMenu();
  } catch (err) {
    // Ctrl+C during any prompt rejects with ExitPromptError
    if (err.name === "ExitPromptError") {
      exitMenu();
    }
    console.error(`\n[Error Detail]: ${err.message}`);
    
    try {
      const tryLoad = await select({
        message: "Failed to load. Do you want to reload the app?",
        choices: [
          { name: "Yes", value: true },
          { name: "No", value: false },
        ],
      });

      if (tryLoad) {
        await loadApp();
      } else {
        exitMenu();
      }
    } catch {
      exitMenu();
    }
  }
};

await loadApp();
