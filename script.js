const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const historyList = document.getElementById("historyList");

let currentInput = "";

buttons.forEach(button => {

  button.addEventListener("click", () => {

    const value = button.textContent;

    handleInput(value);

  });

});

function handleInput(value){

  if(value === "C"){

    currentInput = "";
    display.value = "";

  }

  else if(value === "⌫"){

    currentInput = currentInput.slice(0,-1);
    display.value = currentInput;

  }

  else if(value === "="){

    calculateResult();

  }

  else if(value === "%"){

  try{

    currentInput = (eval(currentInput) / 100) + "*";
    display.value = currentInput;

  }

  catch{

    display.value = "Error";
    currentInput = "";

  }

}

else{

  currentInput += value;
  display.value = currentInput;

}

}

function calculateResult(){

  try{

    const expression = currentInput;

    currentInput = eval(currentInput).toString();

    display.value = currentInput;

    // Add to history
    const li = document.createElement("li");

    li.textContent = `${expression} = ${currentInput}`;

    historyList.prepend(li);

  }

  catch{

    display.value = "Error";
    currentInput = "";

  }

}

document.addEventListener("keydown", (event) => {

  const key = event.key;

  // Numbers
  if (!isNaN(key)) {

    handleInput(key);

  }

  // Operators
  else if (["+", "-", "*", "/", "."].includes(key)) {

    handleInput(key);

  }

  // Percentage
  else if (key === "%") {

    handleInput("%");

  }

  // Enter Key
  else if (key === "Enter") {

    event.preventDefault();
    handleInput("=");

  }

  // Backspace
  else if (key === "Backspace") {

    handleInput("⌫");

  }

  // Escape Key
  else if (key === "Escape") {

    handleInput("C");

  }

});