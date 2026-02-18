let display = document.getElementById('display');
let currentInput = '';
let memory = 0;
let isDegrees = true; // Default to degrees

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        if (value === 'C') {
            currentInput = '';
            display.value = '';
        } else if (value === '⌫') {
            currentInput = currentInput.slice(0, -1);
            display.value = currentInput;
        } else if (value === '=') {
            try {
                currentInput = eval(currentInput.replace(/sin|cos|tan|log|ln|√|!|π|e/g, match => {
                    switch (match) {
                        case 'sin': return `Math.sin(${isDegrees ? 'Math.PI/180*' : ''}`;
                        case 'cos': return `Math.cos(${isDegrees ? 'Math.PI/180*' : ''}`;
                        case 'tan': return `Math.tan(${isDegrees ? 'Math.PI/180*' : ''}`;
                        case 'log': return 'Math.log10';
                        case 'ln': return 'Math.log';
                        case '√': return 'Math.sqrt';
                        case '!': return 'factorial';
                        case 'π': return 'Math.PI';
                        case 'e': return 'Math.E';
                        default: return match;
                    }
                })).toString();
                display.value = currentInput;
            } catch {
                display.value = 'Error';
                currentInput = '';
            }
        } else {
            currentInput += value;
            display.value = currentInput;
        }
    });
});

// Scientific functions
document.getElementById('deg-rad').addEventListener('click', () => {
    isDegrees = !isDegrees;
    document.getElementById('deg-rad').textContent = isDegrees ? 'DEG' : 'RAD';
});

document.getElementById('m-plus').addEventListener('click', () => {
    memory += parseFloat(currentInput) || 0;
});

document.getElementById('m-minus').addEventListener('click', () => {
    memory -= parseFloat(currentInput) || 0;
});

document.getElementById('mr').addEventListener('click', () => {
    currentInput += memory.toString();
    display.value = currentInput;
});

document.getElementById('mc').addEventListener('click', () => {
    memory = 0;
});

// Factorial function
function factorial(n) {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

// Theme toggle
document.querySelector('.theme-toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

// Tips toggle
document.querySelector('.toggle-tips').addEventListener('click', () => {
    document.querySelector('.tips-sidebar').classList.toggle('collapsed');
});