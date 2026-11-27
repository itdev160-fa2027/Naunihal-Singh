const {useState} = React;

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


function App(){
    const[expenses, setExpenses]= useState(SAMPLE_EXPENSES);
    const[selectedCategory, setSelectedCategory]= useState("all");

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