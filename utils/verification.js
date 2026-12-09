const verifyUserInput = {
  menuItem: (input, menuLimit) => {
    const strInput = String(input ?? "").trim();
    const inputCode = Number(strInput);
    if (strInput === "" || Number.isNaN(inputCode)) {
      return false;
    } else if (strInput === "" || Number.isNaN(inputCode)) {
      return false;
    } else if (inputCode <= 0 || inputCode > menuLimit) {
      return false;
    } else {
      return inputCode;
    }
  },
  quantiy: (input) => {
    const strInput = String(input ?? "").trim();
    const inputCode = Number(strInput);
    if (strInput === "" || Number.isNaN(inputCode)) {
      return false;
    } else if (typeof inputCode !== "number" || Number.isNaN(inputCode)) {
      return false;
    } else if (inputCode <= 0) {
      return false;
    } else {
      return true;
    }
  },
};

export default verifyUserInput;
