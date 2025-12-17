const display = document.getElementById("display");
const numButtons = document.querySelectorAll(".num");
const oprButtons = document.querySelectorAll(".opr");
const equalButton = document.querySelector(".btn-equal");
console.log(display.value);

let screenValue = "0";

function updateDisplay() {
    display.value = screenValue;
}

numButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        if(screenValue === "0") {
            screenValue = btn.textContent;
        } else {
            screenValue += btn.textContent;
        }
       updateDisplay();
    });
});

oprButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.textContent;
        if(value === "AC") {
            screenValue = "0";
          } else if(value === "DEL") {
            screenValue = screenValue.slice(0, -1);
            if(screenValue === "") screenValue = "0";
          } else {
            const lastChar = screenValue[screenValue.length -1];
            const operators = ["+", "-", "*", "/", "%"];
            if(!operators.includes(lastChar)) {
                screenValue += value;
            }
          }
            updateDisplay();
    });
});

equalButton.addEventListener("click", () => {
    try {
        const result = Function('"use strict";return (' + screenValue + ')')();
        screenValue = String(result);
        updateDisplay();
    } catch {
        screenValue = "Error";
        updateDisplay();
    }
});
