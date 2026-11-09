let tasks=[];
let taskIdCounter=1;
// update: global variables for DOM elements
const taskInput= document.getElementById("taskInput");
const addTaskButton= document.getElementById("addTaskButton");
const todoList= document.getElementById("todo-List");   

// update: validation made independent task 
function validateTaskInput(taskText)
{
    //vaildate input 
    if (taskText === "")
        {alert("PLease enter a task!");
            console.log("Task addition failed: empty input");
            return false;
        }

    if (taskText.length>100)
    {
        alert("Task is too long! Please keep it under 100 characters.");
        console.log("Task addition failed: task too long");
        return false;
    }
    return true;
}



// part B: method to add task from user input
function addTask(taskText)
{
    console.log(`Attempting to add task: "${taskText}"`);
    if(!validateTaskInput(taskText))
    {
        return null;
    }

    // create new task object
    const task= {
        id: taskIdCounter++,
        text: taskText,
        completed:false,
        createdAt: new Date()
    };

    // add task to tasks array
    tasks.push(task);
    console.log("Task added to array:", task);

    // create list item element
    const listItem= createTaskElement(task);

    // append to list
    todoList.appendChild(listItem);

    // update statistics
    updateTaskStats();
    console.log(`task "${taskText}" added successfully. Total tasks: ${tasks.length}`);

    return task;
}

// part-c build the list item for a task 

function createTaskElement(task)
{
    // create list item
    const listItem = document.createElement("li");

    listItem.className = "task-item";
    listItem.setAttribute("data-task-id", task.id);

    // create task text span
    const taskTextSpan = document.createElement("span");

    taskTextSpan.className = "task-text";
    taskTextSpan.textContent = task.text;

    // create status span
    const statusSpan = document.createElement("span");

    statusSpan.className = "status";

    // update: delete button
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("data-action", "delete")

    // set initial state
    if (task.completed)
    {
        listItem.classList.add("done");

        statusSpan.textContent = "\u2713 Done";
        statusSpan.classList.add("status-done");
    }
    else
    {
        statusSpan.textContent = "\u23F3 Pending";
        statusSpan.classList.add("status-pending");
    }

    // append spans to list item
    listItem.appendChild(taskTextSpan);
    listItem.appendChild(statusSpan);

    // update: delete btn appended to list item element
    listItem.appendChild(deleteButton);
    
    console.log("Created task element:", listItem);

    return listItem;
}

// part-d : toggle a tasks completion state
function toggleTaskCompletion(taskId)
{
    console.log(`Toggling completion for task ID:${taskId}`);

    // find task in array 
    const task = tasks.find(t=>t.id ===taskId);
    if(!task)
    {
        console.error(`task with ID: ${taskId} not found`);
        return;
    } 
    
    // toggle completion status
    task.completed=!task.completed;
    console.log(`task ${task.text} is now ${task.completed ? 'completed' : 'pending'}`);

    // find and update DOM element
    const listItem = document.querySelector(`[data-task-id="${taskId}"]`);
    const statusSpan= listItem.querySelector(".status");
    
    if(task.completed)
    {
        listItem.classList.add("done");
        statusSpan.textContent="\u2713 Done";
        statusSpan.classList.remove("status-pending");
        statusSpan.classList.add("status-done");
    }
    else
    {
        listItem.classList.remove("done");
        statusSpan.textContent="\u23F3 Pending";
        statusSpan.classList.remove("status-done");
        statusSpan.classList.add("status-pending");
    }

    // update statistics
    updateTaskStats();
}

//update: delete task
function deleteTask(taskId)
{
    const task = tasks.filter((t)=>t.id ===taskId);
    if(!task)
    {
        console.error(`task with ID: ${taskId} not found`);
        return;
    } 

     const listItem = document.querySelector(`[data-task-id="${taskId}"]`);
     listItem.remove();

    //update stats
    updateTaskStats();
    console.log(`stats updated - Total: ${totalTasks}, completed ${completedTasks}, pending: ${pendingTasks}`);
}

// part-e: update the task statistics

function updateTaskStats()
{
    const totalTasks= tasks.length;
    const completedTasks=tasks.filter(task=> task.completed).length;
    const pendingTasks= totalTasks-completedTasks;

    //update
    const countLabel = `(${totalTasks} taks${totalTasks !==1 ?"s":" "})`;
    document.getElementById("taskCount").textContent= countLabel;

    // update DOM elements
    document.getElementById("taskCount").textContent= `(${totalTasks} task${totalTasks !==1 ? 's' :''})`;
    document.getElementById("completedTasks").textContent= `Completed: ${completedTasks}`;
    document.getElementById("pendingTasks").textContent= `Pending: ${pendingTasks}`;

    console.log(`stats updated - Total: ${totalTasks}, completed ${completedTasks}, pending: ${pendingTasks}`);
}

// part-f: Add task with enter key and also button


//update
function handleAddTask()
{
    const taskText = taskInput.value.trim();
    const task = addTask(taskText);
    if(task !== null)
    {
        taskInput.value="";
    }
}
    const handleListClick= function(event)
    {
        const listItem = event.target.closest(".task-item");
        if (listItem === null){return;}

        const taskId = parseInt(listItem.dataset.taskId);
        console.log(`List clicked: target is <${event.target.tagName.toLowerCase()}> task ID ${taskId}`);

        if (event.target.dataset.action === "delete")
        {
            deleteTask(taskId);
        }
        else{toggleTaskCompletion(taskId);}
    }

    const handleInputKeyDown = (event)=>{
        if(event.key=== "Enter")
        {
            handleAddTask();
        }
    }

    //Attaching listeners
    addTaskButton.addEventListener("click", handleAddTask);
    todoList.addEventListener("click", handleListClick);
    taskInput.addEventListener("keydown", handleInputKeyDown);


console.log("To-Do List application loaded successfully.");