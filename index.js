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

let bksBtn = document.querySelector('#key-bksp');
bksBtn.addEventListener('click', () => {
  if (operator === '' && operand.length > 0) {
    operand = operand.slice(0, -1);
    if (operand.length === 0) {
      numbersDisplay.innerText = 0;
    } else {
      numbersDisplay.innerText = operand;
    }
  } else if (operator !== '' && operated.length > 0) {
    operated = operated.slice(0, -1);
    if (operated.length === 0) {
      numbersDisplay.innerText = 0;
    } else {
      numbersDisplay.innerText = operated;
    }
  }
});

let dotBtn = document.querySelector('#key-dot');
dotBtn.addEventListener('click', (e) => {
  if (operator === '') {
    if (operand.length < 9 && !operand.includes('.')) {
      operand += '.';
      numbersDisplay.innerText = operand;
      e.target.disabled = true;
    }
  } else {
    if (operated.length < 9 && !operated.includes('.')) {
      operated += '.';
      numbersDisplay.innerText = operated;
      e.target.disabled = true;
    }
  }
});

let clearBtn = document.querySelector('#key-canc');
clearBtn.addEventListener('click', () => {
  operand = '';
  operator = '';
  operated = '';
  numbersDisplay.innerText = '0';
  dotBtn.disabled = false;
});

let plusBtn = document.querySelector('#key-plus');
plusBtn.addEventListener('click', () => {
  if (operand !== '' && operator !== '' && operated !== '') {
    getResult();
    operator = 'add';
    return;
  }

  if (operand !== '') {
    operator = 'add';
    dotBtn.disabled = false;
  }
});

let minusBtn = document.querySelector('#key-minus');
minusBtn.addEventListener('click', () => {
  if (operand !== '' && operator !== '' && operated !== '') {
    getResult();
    operator = 'subtract';
    return;
  }

  if (operand !== '') {
    operator = 'subtract';
    dotBtn.disabled = false;
  }
});

let divideBtn = document.querySelector('#key-fract');
divideBtn.addEventListener('click', () => {
  if (operand !== '' && operator !== '' && operated !== '') {
    getResult();
    operator = 'divide';
    return;
  }

  if (operand !== '') {
    operator = 'divide';
    dotBtn.disabled = false;
  }
});

let timesBtn = document.querySelector('#key-times');
timesBtn.addEventListener('click', () => {
  if (operand !== '' && operator !== '' && operated !== '') {
    getResult();
    operator = 'multiply';
    return;
  }

  if (operand !== '') {
    operator = 'multiply';
    dotBtn.disabled = false;
  }
});

function getResult() {
  if (operator === '' || operand === '' || operated === '') {
    numbersDisplay.innerText = 'ERROR';
    return;
  }

  let result = operate(operator, operand, operated);
  let str = String(result);
  let resultStr = '';
  if (str.length <= 10) {
    resultStr = str;
    numbersDisplay.innerText = resultStr;
    dotBtn.disabled = false;
    operand = resultStr;
    operator = '';
    operated = '';
    return;
  }
  if (str.includes('.')) {
    resultStr = Number(result.toPrecision(9)).toString().slice(0, 10);
    numbersDisplay.innerText = resultStr;
    dotBtn.disabled = false;
    operand = resultStr;
    operator = '';
    operated = '';
    return;
  }
  if (str.length > 10) {
    resultStr = result.toExponential(4);
    numbersDisplay.innerText = resultStr;
    dotBtn.disabled = false;
    operand = '';
    operator = '';
    operated = '';
    return;
  }
}

let equalBtn = document.querySelector('#key-equal');
equalBtn.addEventListener('click', getResult);

document.addEventListener('keypress', (e) => {
  function pressBtnById(id) {
    document.querySelector(`#${id}`).click();
  }

  switch (e.key) {
    case '1':
      pressBtnById('key-1');
      break;
    case '2':
      pressBtnById('key-2');
      break;
    case '3':
      pressBtnById('key-3');
      break;
    case '4':
      pressBtnById('key-4');
      break;
    case '5':
      pressBtnById('key-5');
      break;
    case '6':
      pressBtnById('key-6');
      break;
    case '7':
      pressBtnById('key-7');
      break;
    case '8':
      pressBtnById('key-8');
      break;
    case '9':
      pressBtnById('key-9');
      break;
    case '0':
      pressBtnById('key-0');
      break;
    case '+':
      pressBtnById('key-plus');
      break;
    case '-':
      pressBtnById('key-minus');
      break;
    case '*':
      pressBtnById('key-times');
      break;
    case '/':
      pressBtnById('key-fract');
      break;

    case '.':
      pressBtnById('key-dot');
      break;
    case '=':
    case 'Enter':
      pressBtnById('key-equal');
      break;
    case 'c':
    case 'C':
      pressBtnById('key-canc');
      break;
    case 'b':
    case 'B':
      pressBtnById('key-bksp');
      break;
    default:
      break;
  }
});
