// activity 11 : React expense tracker
const {useState, useEffect} = React;

// The localStorage key for this activity's saved expenses

const STORGAGE_KEY = "activity11-expenses";

// Starting data, the same five expenses as Activities 9 and 10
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
        amount:68.15,
        category:"utilities"
    },
    {
        id:4,
        description:"Movie tickets",
        amount:24,
        category:"entertainment"
    },
    {
        id:5,
        description:"Coffee",
        amount:4.75,
        category:"food"
    }
];

function loadExpenses(){
    try{
        const saved = localStorage.getItem(STORGAGE_KEY);

        if (saved===null){
            console.log("No saved expenses found, starting with sample data.");
            return SAMPLE_EXPENSES;
        }
         const savedExpenses = JSON.parse(saved);
         console.log(`Loded saved ${savedExpenses.length} expenses form local storage.`);
         return savedExpenses;
      }
      catch(error){
        console.error("Could not load saved expenses:", error);
        return SAMPLE_EXPENSES;
      }
}

function ExpenseItem({expense, onDelete}){
    return (
        <li className="expense-item">
            <span className="expense-description">{expense.description}</span>
            <span className="expense-amount">{expense.amount.toFixed(2)}</span>
            <span className="expense-category">{expense.category}</span>
            <button className="delete-btn" onClick={()=> onDelete(expense.id)}>Delete</button>
        </li>
    )
}

function ExpenseList({expenses, onDelete}){
    return(
        <ul className="expense-list">
            {expenses.length === 0 ?
            (<li className="empty-message">No expenses to show</li>)
            :
            (
                expenses.map((expense)=> (
                    < ExpenseItem key={expense.id} expense= {expense} onDelete={onDelete}/>
                ))
            )}
        </ul>
    )
}

function validateExpenses(description, amount, category){
    const errors = {};

    if(description === ""){
        errors.description = "Please enter a valid description";
    }

    if(isNaN(amount) || amount<=0){
        errors.amount ="Please enter an amount greater than zero.";
    }

    if(category=== ""){
        errors.category="Please choose a category";
    }

    return errors;
}

function ExpenseForm ({onAdd}){
    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");
    const [errors, setErrors] = useState("");

    function handleSubmit(event){
        event.preventDefault();

        const trimmedDescription = description.trim();
        const parsedAmount = parseFloat(amount);

        const newErrors = validateExpenses(
            trimmedDescription,
            parsedAmount,
            category
        );

        setErrors(newErrors);

        if(Object.keys(newErrors).length>0){
            console.log("Expenses not added:", newErrors);
            return;
        }

        onAdd({
            id: Date.now(),
            description: trimmedDescription,
            amount: parsedAmount,
            category,
        });

        setDescription("");
        setAmount("");
        setCategory("");
    }


    return(
        <form className="add-fields" onSubmit={handleSubmit} noValidate>
            <div className="field">
                <label htmlFor="descriptionInput">Description</label>
                <input
                type="text"
                id="descriptionInput"
                className="form-control"
                value={description}
                onChange={(event)=> setDescription(event.target.value)}
                />

                {errors.description &&(<p 
                className="error-message"> {errors.description}</p>)}
            </div>
            <div className="field">
                <label htmlFor="amountINput">Amount</label>
                <input
                type="number"
                id="amountInput"
                className="form-control"
                step = "0.01"
                value={amount}
                onChange={(event)=> setAmount(event.target.value)
                }/>
                {errors.amount && <p
                    className="error-message">{errors.amount}</p>}
            </div>

            <div className="field">
                <label htmlFor="category-input">Category</label>
                <select
                id="category-input"
                className="form-control"
                value={category}
                onChange={(event)=> setCategory(event.target.value)}>
                    <option value="">Choose a category</option>
                    <option value="food">Food</option>
                    <option value="transportation">Transportation</option>
                    <option value="utilities">Utilities</option>
                    <option value="entertainment">Entertainment</option>
                </select>
                {errors.category && <p
                    className="error-message">{errors.category}</p>}
            </div>
            <button type="submit" className="add-btn">Add Expense</button>
        </form>
    )
}

function App(){
    const[expenses, setExpenses]= useState(()=> loadExpenses());
    const[selectedCategory, setSelectedCategory]= useState("all");
    const [saveError, setSaveError] = useState("");

    // save expenses eachtinme they change 
    useEffect(()=>{
        try{
            localStorage.setItem(STORGAGE_KEY, JSON.stringify(expenses));
            console.log(`Saved ${expenses.length} expenses to local storage`);
        }
        catch(error){
            console.error("Could not save expenses:", error);
            setSaveError("Your changes could not be saved");
        }
    }, [expenses]);

    function handleAdd(newExpense){
        setExpenses([...expenses, newExpense]);
        console.log("Added expense:", newExpense);
    }


    //event handlers ???
    function handleDelete(id){
        setExpenses(expenses.filter((expense)=> expense.id !==id));
        console.log(`Deleted expense ${id}`);
    }

    function handleCategoryChange(event){
        setSelectedCategory(event.target.value);
    }

    const visibleExpenses = 
    selectedCategory==="all" ?
    expenses :
    expenses.filter((expense)=> expense.category === selectedCategory);

    const total = visibleExpenses.reduce(
        (sum, expense) => sum + expense.amount,0
    );

    console.log(`Rendered ${visibleExpenses.length} of ${expenses.length} expenses`);


    return(
        <div className="tracker-container">
            <section className="add-section">
                <h2>Add an expense</h2>
                <ExpenseForm onAdd={handleAdd}/>
                {saveError && <p
                className="error-message">{saveError}</p>}
            </section>

            <section className="list-section">
                <div className="filter-row">
                    <label htmlFor="categoryFilter">Show</label>
                    <select id="categoryFilter"
                    className="form-control"
                    value={selectedCategory}
                    onChange={handleCategoryChange}>
                        <option value="all">All Categories</option>
                        <option value="food">Food</option>
                        <option value="transportation">Transportation</option>
                        <option value="utilities">Utilities</option>
                        <option value="entertainment">Entertainment</option>
                    </select>
                </div>
                <ExpenseList expenses={visibleExpenses} onDelete={handleDelete} />
                <p className="expense-total">Total: ${total.toFixed(2)}</p>
            </section>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);