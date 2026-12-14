import { confirmExit } from "../state/shared.js";

const exitMenu = async () => {
  const canExit = await confirmExit();
  if (!canExit) {

  console.clear();
  console.log("\nThanks For Coming!, see you in another time \n");
  process.exit(0);
  }
};

export default exitMenu;