// TOP Calculator

let operand = '';
let operator = '';
let operated = '';

function add(A, B) {
  return Number(A) + Number(B);
}

function subtract(A, B) {
  return Number(A) - Number(B);
}

function multiply(A, B) {
  return Number(A) * Number(B);
}

function divide(A, B) {
  return Number(A) / Number(B);
}

function operate(operator, operand, operated) {
  switch (operator) {
    case 'add':
      return add(operand, operated);
    case 'subtract':
      return subtract(operand, operated);
    case 'multiply':
      return multiply(operand, operated);
    case 'divide':
      return divide(operand, operated);
    default:
      return 'ERROR';
  }
}

const numbersDisplay = document.querySelector('#numbers');

let numberKeyBtns = document.querySelectorAll('.number');
for (btn of numberKeyBtns) {
  btn.addEventListener('click', (e) => {
    if (operator === '' && operand.length < 9) {
      operand += e.target.innerText;
      numbersDisplay.innerText = operand;
    } else if (operator !== '' && operated.length < 9) {
      operated += e.target.innerText;
      numbersDisplay.innerText = operated;
    }
  });
}

let clearBtn = document.querySelector('#key-canc');
clearBtn.addEventListener('click', () => {
  operand = '';
  operator = '';
  operated = '';
  numbersDisplay.innerText = '0';
});

let plusBtn = document.querySelector('#key-plus');
plusBtn.addEventListener('click', () => {
  if (operand !== '') {
    operator = 'add';
  }
});

let minusBtn = document.querySelector('#key-minus');
minusBtn.addEventListener('click', () => {
  if (operand !== '') {
    operator = 'subtract';
  }
});

let divideBtn = document.querySelector('#key-fract');
divideBtn.addEventListener('click', () => {
  if (operand !== '') {
    operator = 'divide';
  }
});

let timesBtn = document.querySelector('#key-times');
timesBtn.addEventListener('click', () => {
  if (operand !== '') {
    operator = 'multiply';
  }
});

let equalBtn = document.querySelector('#key-equal');
equalBtn.addEventListener('click', () => {
  if (operator === '' || operand === '' || operated === '') {
    return;
  }

  let result = operate(operator, operand, operated);
  let str = String(result);
  let resultStr = '';
  if (str.length <= 10) {
    resultStr = str;
    numbersDisplay.innerText = resultStr;
    return;
  }
  if (str.includes('.')) {
    resultStr = Number(result.toPrecision(9)).toString().slice(0, 10);
    numbersDisplay.innerText = resultStr;
    return;
  }
  if (str.length > 10) {
    resultStr = result.toExponential(4);
    numbersDisplay.innerText = resultStr;
    return;
  }
});

/*
<button class="key" id="key-dot">,</button>

XX <button class="key" id="key-equal">=</button>
XX <button class="key" id="key-plus">+</button>
XX <button class="key" id="key-minus">-</button>
XX <button class="key" id="key-fract">/</button>
XX <button class="key" id="key-times">x</button>
XX <button class="key" id="key-canc">C</button>
XX <button class="key" id="key-7">7</button>
XX <button class="key" id="key-8">8</button>
XX <button class="key" id="key-9">9</button>
XX <button class="key" id="key-4">4</button>
XX <button class="key" id="key-5">5</button>
XX <button class="key" id="key-6">6</button>
XX <button class="key" id="key-1">1</button>
XX <button class="key" id="key-2">2</button>
XX <button class="key" id="key-3">3</button>
XX <button class="key" id="key-0">0</button>
*/
