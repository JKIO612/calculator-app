let display = '0';
let previousValue = null;
let operation = null;
let waitingForNewValue = false;

const displayElement = document.getElementById('display');

function updateDisplay() {
    displayElement.textContent = display;
    /* if (display.length > 10) {  
        displayElement.textContent = 'Error'; // Display error if too long
        display = '0';
        previousValue = null;
        operation = null;
    } */
}

function inputNumber(num) {
    if (waitingForNewValue) {
        display = String(num);
        waitingForNewValue = false;
    } else {
        display = display === '0' ? String(num) : display + num;
    }
    updateDisplay();
}

function inputOperation(nextOperation) {
    const inputValue = parseFloat(display);

    if (nextOperation === '%') {
        display = String(inputValue / 100);
        updateDisplay();
        return;
    }

    if (previousValue === null) {
        previousValue = inputValue;
    } else if (operation) {
        const currentValue = previousValue || 0;
        const newValue = calculate(currentValue, inputValue, operation);

        display = String(newValue);
        previousValue = newValue;
        updateDisplay();
    }

    waitingForNewValue = true;
    operation = nextOperation;
    
    highlightOperation(nextOperation);
}

function calculate(firstValue, secondValue, operation) {
    switch (operation) {
        case '+':
            return firstValue + secondValue;
        case '-':
            return firstValue - secondValue;
        case '×':
            return firstValue * secondValue;
        case '÷':
            if (secondValue === 0) {
                alert('Cannot divide by zero!');
                return firstValue;
            }
            return firstValue / secondValue;
        case '=':
            return secondValue;
        default:
            return secondValue;
    }
}

function performCalculation() {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
        const newValue = calculate(previousValue, inputValue, operation);
        display = String(newValue);
        previousValue = null;
        operation = null;
        waitingForNewValue = true;
        updateDisplay();
    }
    
    clearOperationHighlight();
}

function clearDisplay() {
    display = '0';
    previousValue = null;
    operation = null;
    waitingForNewValue = false;
    updateDisplay();
    clearOperationHighlight();
}

function backspace() {
    if (display.length > 1) {
        display = display.slice(0, -1);
    } else {
        display = '0';
    }
    updateDisplay();
}

function inputDecimal() {
    if (waitingForNewValue) {
        display = '0.';
        waitingForNewValue = false;
    } else if (display.indexOf('.') === -1) {
        display = display + '.';
    }
    updateDisplay();
}

//Visual feedback functions
function highlightOperation(op) {
    clearOperationHighlight();
    
    const buttons = document.querySelectorAll('.btn-operator');
    buttons.forEach(button => {
        if (button.textContent === op) {
            button.classList.add('active');
        }
    });
}

function clearOperationHighlight() {
    const buttons = document.querySelectorAll('.btn-operator');
    buttons.forEach(button => {
        button.classList.remove('active');
    });
}

document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        inputNumber(parseInt(key));
    }
    
    switch (key) {
        case '+':
            inputOperation('+');
            break;
        case '-':
            inputOperation('-');
            break;
        case '*':
            inputOperation('×');
            break;
        case '/':
            event.preventDefault(); //Prevent browser search
            inputOperation('÷');
            break;
        case '=':
        case 'Enter':
            event.preventDefault();
            performCalculation();
            break;
        case '.':
            inputDecimal();
            break;
        case 'Escape':
        case 'c':
        case 'C':
            clearDisplay();
            break;
        case 'Backspace':
            backspace();
            break;
        case '%':
            inputOperation('%');
            break;
    }
});

updateDisplay();