// Get elements
const expression = document.getElementById('expression');
const result = document.getElementById('Results');
const buttons = document.querySelectorAll('.btn');

let currentExpression = '';
let currentResult = '0';

// Update display
function updateDisplay() {
    expression.textContent = currentExpression || ' ';
    result.value = currentResult;
}

// Handle button clicks
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const action = button.dataset.action;
        const value = button.dataset.value;

        if (action === 'clear') {
            currentExpression = '';
            currentResult = '0';
        } 
        else if (action === 'back') {
            currentExpression = currentExpression.slice(0, -1);
            if (currentExpression === '') {
                currentResult = '0';
            }
        } 
        else if (action === 'equals') {
            try {
                // Evaluate the expression
                currentResult = eval(currentExpression).toString();
                currentExpression = currentResult;
            } catch (error) {
                currentResult = 'Error';
                currentExpression = '';
            }
        } 
        else if (value) {
            // Add number or operator
            if (currentResult === '0' && !isNaN(value)) {
                currentExpression = value;
            } else {
                currentExpression += value;
            }
            currentResult = currentExpression;
        }

        updateDisplay();
    });
});

// Initialize display
updateDisplay();
