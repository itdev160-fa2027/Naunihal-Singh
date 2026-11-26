//key for local storage
const STORAGE_KEY = "activity9-expenses"

//initial data
const SAMPLE_EXPENSES=[
    {
        id:1,
        description:"Groceries",
        amount:52.4,
        category:"food"
    },
    {
        id:2,
        description:"Bus pass",
        amount:30,
        category:"transportation"
    },
    {
        id:3,
        description:"Electricity bill",
        amount:60,
        category:"utilities"
    },
    {
        id:4,
        description:"Movie tickets",
        amount:12,
        category:"entertainment"
    },
    {
        id:5,
        description:"Coffee",
        amount:6.75,
        category:"food"
    }
];

//element references
const descriptionInput = document.getElementById("descriptionInput");
const amountInput = document.getElementById("amountInput");
const categoryInput = document.getElementById("categoryInput");
const addExpenseButton = document.getElementById("addExpenseBtn");
const errorMessage = document.getElementById("ErrorMessage");
const categoryFilter = document.getElementById("categoryFilter");
const expenseList = document.getElementById("expenseList");
const expenseTotal = document.getElementById("expenseTotal");

function loadExpenses(){
    try{
       const saved = localStorage.getItem(STORAGE_KEY);

       if(saved===null)
       {
        console.log("No saved expenses, starting with sample data")
        return SAMPLE_EXPENSES;
       }

       const savedExpenses = JSON.parse(saved);
       console.log(`Loaded ${savedExpenses.length} expense from local storage`);
       return savedExpenses;
    }
    catch(error){
        console.log("error loading saved expenses, loading with sample data", error);
        return SAMPLE_EXPENSES;
    }
}


function saveExpenses(){
    try{
        localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    }
    catch(error){
        console.log("Could not load expenses", error);
        errorMessage.textContent("Your changes could not be saved.");
    }
}


// application begins with all expenses 
let expenses = loadExpenses();
let selectedCategory = "all";

// function to replace the current array, save and redraw page
function setExpense(newExpenses){
    expenses= newExpenses;
    saveExpenses();
    render();
}

function createExpenseItem(expense){
    const item = document.createElement("li");
    item.className="expense-item";

    const description = document.createElement("span");
    description.className="expense-description";
    description.textContent= expense.description;

    const category = document.createElement("span");
    category.className="expense-category"
    category.textContent=expense.category;

    const amount = document.createElement("span");
    amount.className="expense-amount";
    amount.textContent = `$${expense.amount.toFixed(2)}`;

    const deleteButton= document.createElement("button");
    deleteButton.textContent="Delete";
    deleteButton.className="delete-btn";

    // event listener, li level, no bubbling
    deleteButton.addEventListener("click", ()=> deleteExpense(expense.id));

    item.appendChild(description);
    item.appendChild(category);
    item.appendChild(amount);
    item.appendChild(deleteButton);

    return item;
}

function render(){
    const visibleExpenses = selectedCategory==="all" ?
    expenses : expenses.filter((expense)=> expense.category === selectedCategory);

    expenseList.innerHTML = "";

    if(visibleExpenses.length === 0){
        const message = document.createElement("li");
        message.className= "empty-messsage";
        message.textContent = "No expenses to show.";
        expenseList.appendChild(message);
    }

    visibleExpenses.forEach((expense)=>{
        expenseList.appendChild(createExpenseItem(expense));
    });

    const total = visibleExpenses.reduce((Sum, expense)=> Sum + expense.amount,0);

    expenseTotal.textContent = `Total $${total.toFixed(2)}`;

    console.log(`Rendedred ${visibleExpenses.length} of ${expenses.length}`);
}

function vaildateExpense(description, amount, category){
    if(description===""){
        return "PLease enter a description";
    }

    if(isNaN(amount)|| amount<=0){
        return "Please enter an amount greater than zero";
    }

    if(category===""){
        return "Please choose a category";
    }
    return "";
}

//event handlers
function handleAddExpense(){
    const description = descriptionInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const category = categoryInput.value;
    
    
    const error = vaildateExpense(description, amount, category);

    if (error!==""){
        console.log(`Expense not added ${error}`);
        return;
    }

    const newExpense ={id:Date.now(), description, amount, category };

    setExpense([...expenses, newExpense]);
    console.log("New expense added" ,newExpense);

    descriptionInput.value="";
    amountInput.value = "";
    categoryInput.value = "";
}


function deleteExpense(id){
    setExpense(expenses.filter((expenses)=> expenses.id!== id));
    console.log(`Deleted wxpense ${id}`);
}

function handleCategoryChange(){
    selectedCategory = categoryFilter.value;
    render();
}

//attach event listeners to buttons

addExpenseButton.addEventListener("click", handleAddExpense);
categoryFilter.addEventListener("change", handleCategoryChange);

render();
console.log("Expense tracker application loaded successfully!!");