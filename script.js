// let memory = 0;
// let string = '';

// let button = document.querySelectorAll('.button')
// Array.from(button).forEach((button) => {
//     button.addEventListener('click', (e) => {
//         if (e.target.innerHTML == '=') {
//             string = eval(string);
//             document.querySelector('input').value = string;
//         }
//         else if (e.target.innerHTML == 'C') {
//             string = '';
//             document.querySelector('input').value = string;
//         }
//         else if (e.target.innerHTML == 'M+') {
//             string = memory + inputValue;
//             document.querySelector('input').value = string;

//         }
//         else {
//             console.log(e.target)
//             string = string + e.target.innerHTML;
//             document.querySelector('input').value = string;
//         }
//     })
//     function appendNumber(number) {
//         string += number;
//         updateDisplay();
//     }
//     function handleOperation(operation) {
//         if (string) {
//             string += ' ' + operation + ' ';
//             updateDisplay();
//         }
//     }
//     function handleEquals() {
//         try {
//             // Evaluate the expression
//             let result = eval(string);
//             string = result.toString();
//             updateDisplay();
//         } catch (e) {
//             alert('Error');
//         }
//     }

//     function clearDisplay() {
//         string = '';
//         updateDisplay();
//     }

//     function updateDisplay() {
//         document.getElementById('display').value = string;
//     }
// })
// let inputString = '';

// document.querySelectorAll('.button').forEach(button => {
//     button.addEventListener('click', (e) => {
//         const value = e.target.innerHTML;

//         if (value === '=') {
//             try {
//                 // Using math.js to evaluate the expression
//                 inputString = math.evaluate(inputString);
//                 document.getElementById('display').value = inputString;
//             } catch (error) {
//                 document.getElementById('display').value = 'Error';
//                 inputString = '';
//             }
//         } else if (value === 'C') {
//             inputString = '';
//             document.getElementById('display').value = '';
//         } else {
//             inputString += value;
//             document.getElementById('display').value = inputString;
//         }
//     });
// });

// $(document).ready(function () {
//     var images = $('.m img');
//     var container = $('<div></div>');

//     images.each(function () {
//         container.append(this);
//     });

//     $('.m').html(container);
// });
// script.js - clean working calculator

(() => {
    const display = document.querySelector('.input');
    const buttons = document.querySelectorAll('.button');
    let inputString = '';
    let memory = 0;

    function updateDisplay(value) {
        display.value = value;
    }

    function clearDisplay() {
        inputString = '';
        updateDisplay('');
    }

    function handleEquals() {
        try {
            if (!inputString || inputString.trim() === '' || inputString.includes('undefined')) {
                updateDisplay('Error');
                inputString = '';
                return;
            }
            const result = math.evaluate(inputString);
            inputString = String(result);
            updateDisplay(inputString);
        } catch (error) {
            updateDisplay('Error');
            inputString = '';
        }
    }

    // Keep typed expressions in sync with the visible calculator display.
    display.addEventListener('input', () => {
        inputString = display.value;
    });

    display.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            handleEquals();
        } else if (event.key === 'Escape') {
            event.preventDefault();
            clearDisplay();
        }
    });

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.innerHTML;

            if (value === 'C') {
                clearDisplay();
            } 
            else if (value === '=') {
                handleEquals();
            }
            else if (value === 'M+') {
                try {
                    const currentValue = math.evaluate(inputString || '0');
                    if (!isNaN(currentValue)) {
                        memory += currentValue;
                    }
                } catch {
                    updateDisplay('Error');
                    inputString = '';
                }
            } 
            else if (value === 'MR') {
                inputString += memory;
                updateDisplay(inputString);
            }
            else {
                inputString += value;
                updateDisplay(inputString);
            }
        });
    });
})();
