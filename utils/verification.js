

const verifyUserInput = {
  menuItem : (input, menuLimit)=>{
    const inputCode = Number(input.trim())
    if (input.trim() === "") {
      return false
    } else if (typeof inputCode !== "number" || inputCode.isNaN()) {
      return false
    } else if(inputCode <= 0 || inputCode > menuLimit) {
      return false
    } else {
      return inputCode
    }
  },
  quantiy : (input)=>{
    const inputCode = Number(input.trim())
    if (input.trim() === "") {
      return false
    } else if (typeof inputCode !== "number" || inputCode.isNaN()) {
      return false
    } else if(inputCode <= 0) {
      return false
    } else {
      return true
    }
  }

}

export default verifyUserInput