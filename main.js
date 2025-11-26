const display = document.getElementById('display');

function appendtodisplay(input) {
    // Prevent multiple decimal points
    if (input === '.' && display.value.includes('.')) {
        return;
    }
    
    // Clear placeholder when first input
    if (display.value === '0' || display.value === '') {
        display.value = input;
    } else {
        display.value += input;
    }
}

function cleardisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function toggleSign() {
    if (display.value) {
        if (display.value.charAt(0) === '-') {
            display.value = display.value.substring(1);
        } else {
            display.value = '-' + display.value;
        }
    }
}

function calculate() {
    try {
        // Validate expression
        if (!display.value) {
            return;
        }
        
        // Use Function instead of eval for security
        const result = Function('"use strict"; return (' + display.value + ')')();
        
        // Format result
        if (typeof result === 'number') {
            // Handle floating point precision
            display.value = Math.round(result * 100000000) / 100000000;
        } else {
            display.value = 'Error';
        }
    } catch (error) {
        display.value = 'Error';
        setTimeout(() => {
            display.value = '';
        }, 1500);
    }
}

// Allow keyboard input
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    if (key >= '0' && key <= '9') {
        appendtodisplay(key);
    } else if (key === '.') {
        appendtodisplay('.');
    } else if (key === '+' || key === '-') {
        appendtodisplay(key);
    } else if (key === '*') {
        appendtodisplay('*');
        event.preventDefault();
    } else if (key === '/') {
        appendtodisplay('/');
        event.preventDefault();
    } else if (key === 'Enter' || key === '=') {
        calculate();
        event.preventDefault();
    } else if (key === 'Backspace') {
        deleteLast();
        event.preventDefault();
    } else if (key.toLowerCase() === 'c') {
        cleardisplay();
        event.preventDefault();
    }
});