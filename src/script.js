let display = document.getElementById('display');

function appendNumber(number) {
    if(display.value === "0") display.value = "";
    display.value += number;
}

function appendOperator(operator) {
    let lastChar = display.value[display.value.length - 1];
    if(['+', '-', '*', '/'].includes(lastChar)) {
        display.value = display.value.slice(0, -1) + operator;
    } else {
        display.value += operator;
    }
}

function clearDisplay() {
    display.value = '';
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch (e) {
        display.value = "Error";
    }
}
