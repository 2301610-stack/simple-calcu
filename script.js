let currentInput = '';
let operator = '';
let firstValue = '';

function appendNumber(num) {
  currentInput += num;
  document.getElementById('display').value = currentInput;
}

function setOperator(op) {
  if (currentInput === '') return;
  if (firstValue === '') {
    firstValue = currentInput;
    operator = op;
    currentInput = '';
    document.getElementById('display').value = '';
  }
}

function calculate() {
  if (firstValue === '' || currentInput === '') return;
  let result;
  const a = parseFloat(firstValue);
  const b = parseFloat(currentInput);

  switch(operator) {
    case '+': result = a + b; break;
    case '-': result = a - b; break;
    case '*': result = a * b; break;
    case '/': result = b !== 0 ? a / b : 'Error'; break;
  }

  document.getElementById('display').value = result;
  firstValue = '';
  operator = '';
  currentInput = '';
}

function clearDisplay() {
  currentInput = '';
  operator = '';
  firstValue = '';
  document.getElementById('display').value = '';
}
