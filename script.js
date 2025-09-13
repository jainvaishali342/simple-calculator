document.addEventListener('DOMContentLoaded', () => {
    const previousOperandElement = document.getElementById('previous-operand');
    const currentOperandElement = document.getElementById('current-operand');
    const buttons = document.querySelectorAll('.calculator-buttons button');

    let currentOperand = '0';
    let previousOperand = '';
    let operation = undefined;
    let shouldResetScreen = false;

    // Update the display
    function updateDisplay() {
        currentOperandElement.textContent = currentOperand;
        
        if (operation != null) {
            previousOperandElement.textContent = `${previousOperand} ${operation}`;
        } else {
            previousOperandElement.textContent = previousOperand;
        }
    }

    // Clear all values
    function clear() {
        currentOperand = '0';
        previousOperand = '';
        operation = undefined;
    }

    // Delete the last digit
    function deleteDigit() {
        if (currentOperand === '0') return;
        if (currentOperand.length === 1) {
            currentOperand = '0';
        } else {
            currentOperand = currentOperand.slice(0, -1);
        }
    }

    // Append a number to the current operand
    function appendNumber(number) {
        if (shouldResetScreen) {
            currentOperand = '';
            shouldResetScreen = false;
        }
        
        if (number === '.' && currentOperand.includes('.')) return;
        if (currentOperand === '0' && number !== '.') {
            currentOperand = number;
        } else {
            currentOperand += number;
        }
    }

    // Choose an operation
    function chooseOperation(op) {
        if (currentOperand === '0') return;
        
        if (previousOperand !== '') {
            compute();
        }
        
        operation = op;
        previousOperand = currentOperand;
        shouldResetScreen = true;
    }

    // Perform calculation
    function compute() {
        let computation;
        const prev = parseFloat(previousOperand);
        const current = parseFloat(currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert('Cannot divide by zero!');
                    clear();
                    updateDisplay();
                    return;
                }
                computation = prev / current;
                break;
            case '%':
                computation = prev * (current / 100);
                break;
            case '√':
                computation = Math.sqrt(prev);
                break;
            default:
                return;
        }
        
        // Format the result to avoid extremely long decimals
        currentOperand = computation.toString();
        if (currentOperand.includes('.')) {
            const decimalDigits = currentOperand.split('.')[1];
            if (decimalDigits && decimalDigits.length > 8) {
                currentOperand = computation.toFixed(8).toString();
                // Remove trailing zeros
                currentOperand = currentOperand.replace(/\.?0+$/, '');
            }
        }
        
        operation = undefined;
        previousOperand = '';
    }

    // Calculate percentage
    function calculatePercent() {
        const current = parseFloat(currentOperand);
        if (isNaN(current)) return;
        
        if (previousOperand === '') {
            // If no previous operand, just convert to percentage
            currentOperand = (current / 100).toString();
        } else {
            // If there is a previous operand, calculate percentage of that number
            const prev = parseFloat(previousOperand);
            currentOperand = (prev * current / 100).toString();
            shouldResetScreen = true;
        }
    }

    // Calculate square root
    function calculateSquareRoot() {
        const current = parseFloat(currentOperand);
        if (isNaN(current)) return;
        
        if (current < 0) {
            alert('Cannot calculate square root of a negative number!');
            return;
        }
        
        currentOperand = Math.sqrt(current).toString();
        if (currentOperand.includes('.')) {
            const decimalDigits = currentOperand.split('.')[1];
            if (decimalDigits && decimalDigits.length > 8) {
                currentOperand = Math.sqrt(current).toFixed(8).toString();
                // Remove trailing zeros
                currentOperand = currentOperand.replace(/\.?0+$/, '');
            }
        }
    }

    // Add event listeners to buttons
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            if (button.classList.contains('number')) {
                appendNumber(button.textContent);
                updateDisplay();
            } else if (button.classList.contains('operator')) {
                const action = button.dataset.action;
                
                switch (action) {
                    case 'clear':
                        clear();
                        updateDisplay();
                        break;
                    case 'delete':
                        deleteDigit();
                        updateDisplay();
                        break;
                    case 'add':
                        chooseOperation('+');
                        updateDisplay();
                        break;
                    case 'subtract':
                        chooseOperation('-');
                        updateDisplay();
                        break;
                    case 'multiply':
                        chooseOperation('×');
                        updateDisplay();
                        break;
                    case 'divide':
                        chooseOperation('÷');
                        updateDisplay();
                        break;
                    case 'percent':
                        calculatePercent();
                        updateDisplay();
                        break;
                    case 'sqrt':
                        calculateSquareRoot();
                        updateDisplay();
                        break;
                    case 'equals':
                        compute();
                        updateDisplay();
                        break;
                }
            }
        });
    });

    // Add keyboard support
    document.addEventListener('keydown', (event) => {
        if (event.key >= '0' && event.key <= '9') {
            appendNumber(event.key);
            updateDisplay();
        } else if (event.key === '.') {
            appendNumber('.');
            updateDisplay();
        } else if (event.key === '+') {
            chooseOperation('+');
            updateDisplay();
        } else if (event.key === '-') {
            chooseOperation('-');
            updateDisplay();
        } else if (event.key === '*') {
            chooseOperation('×');
            updateDisplay();
        } else if (event.key === '/') {
            chooseOperation('÷');
            updateDisplay();
        } else if (event.key === '%') {
            calculatePercent();
            updateDisplay();
        } else if (event.key === 'Enter' || event.key === '=') {
            event.preventDefault();
            compute();
            updateDisplay();
        } else if (event.key === 'Backspace') {
            deleteDigit();
            updateDisplay();
        } else if (event.key === 'Escape') {
            clear();
            updateDisplay();
        }
    });

    // Initialize display
    updateDisplay();
});