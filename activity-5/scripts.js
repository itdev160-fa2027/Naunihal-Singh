//Part-A: element references
const input1 = document.getElementById("number1");
const input2 = document.getElementById("number2");
const result = document.getElementById("result");
const clearButton = document.getElementById("clear");
const operationButtons = document.querySelectorAll(".operation");

// part-b: math operations

function add(num1, num2) 
{
  return num1 + num2;
}

function subtract(num1,num2)
{
    return num1-num2;
}

function multiply(num1,num2)
{
    return num1*num2;
}

function divide(num1, num2)
{
    return num1 / num2;
}

// part-c: input validation 
function validateInputs()
    {
        const num1 = parseFloat(input1.value);
        const num2 = parseFloat(input2.value);

        if(isNaN(num1))
        {
            showError("Input 1 is not a valid number");
            return null;
        }
        else if(isNaN(num2))
        {
            showError("Input 2 is not a valid number");
            return null;
        }
        else
        {
            return { num1: num1, num2: num2 };
        }
    }

//part-d: event handler functions
function showResult(resultValue)
{
    result.textContent=`Result: ${resultValue}`;
    result.classList.remove("error");
    result.classList.add("success");
    console.log(`Showing result: ${resultValue}`);
}

function showError(message)
{
    result.textContent= message;
    result.classList.remove("success");
    result.classList.add("error");
    console.log(`Showing error: ${message}`);
}
 function clearResult()
 {
    result.textContent="Results will appear here";
    result.classList.remove("success");
    result.classList.remove("error");
 }

 function clearAll()
 {
    input1.value="";
    input2.value="";
    clearResult();
    console.log("Input and results cleared");
 }

 //part-e; event handler functions  
  function handleOperationClick(event)
  {
    const operation = event.currentTarget.dataset.operation;
    console.log(`Operation clicked: ${operation}`);

    const inputs = validateInputs();
    if (inputs === null)
    {
        return;
    }

    const num1 = inputs.num1;
    const num2 = inputs.num2;
    let result;

    switch(operation)
    {
        case "add":
            result = add(num1, num2);
            showResult(result);
            break;
        case "subtract":
            result = subtract(num1, num2);
            showResult(result);
            break;
        case "multiply":
            result = multiply(num1, num2);
            showResult(result);
            break;
        case "divide":
            if (num2 === 0)
            {
                showError("Cannot divide by zero");
                return;
            }
            else
            {
                result = divide(num1, num2);
                showResult(result);
            }
            break;
    }
  }

  function handleInput(event)
  {
    console.log(`Clearing result after editing ${event.target.id}`);
    clearResult();
  }

  // part-f: attaching event listener
  operationButtons.forEach(function(button)
{
    button.addEventListener("click", handleOperationClick);
});

clearButton.addEventListener("click", clearAll);

input1.addEventListener("input", handleInput);
input2.addEventListener("input", handleInput);

console.log("Math Operations widget loaded");