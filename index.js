let display = document.getElementById("display");


function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0,-1);
}

function appendNumber(number) {
    display.value += number;
}

function appendOperator(operator) {
    if (display.value !== '' && !isNaN(display.value.slice(-1))) {
        display.value += operator;
    }
}



function calculateResult() {
    try {
        let expression = display.value.replace(/x/g, '*').replace(/÷/g, '/');
        let result = eval(expression);
        display.value = result;
    } catch (error) {
        display.value = 'Error';
    }
}

function memoryClear() {
    memory = 0;
}

function memoryRecall() {
    display.value = memory.toString();
}


function memoryStore() {
    memory = parseFloat(display.value) || 0;
}

function memoryAdd() {
    memory += parseFloat(display.value) || 0;

}

function memorySubtract() {
    memory -= parseFloat(display.value) || 0;
}

function percentage() {
   let num = parseFloat(display.value);
   display.value = (num / 100).toString();
}

function clearEntry() {
    display.value = '';
}


function reciprocal() {
    let num = parseFloat(display.value);
    if (num !== 0) {
        display.value = 1 / num;
    } else { 
        display.value = 'Error';
    }
}

function square() {
    let num = parseFloat(display.value);
    display.value = (num * num).toString();
}


function squareRoot() {
    let num = parseFloat(display.value);
    if (num >= 0) {
        display.value = Math.sqrt(num).toString();
    } else {
        display.value = 'Error';
    }
  }

 
function toggleSign() {
    if (display.value && display.value !== '0') {
        if (display.value.startsWith('-')) {
            display.value = display.value.substring(1);
        } else {
            display.value = '-' + display.value;
        }
     }
 }
