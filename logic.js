let Todos = []


function Component(index)
{
    let wholeTodo = document.createElement("div");
    let checkBtn = document.createElement("button");
    let todoInfo = document.createElement("div");
    let editBtn = document.createElement("button");
    let deleteBtn = document.createElement("button")

    wholeTodo.className = "wholeTodo";
    checkBtn.className = "checkBtn";
    todoInfo.className = "todoInfo";
    editBtn.className = "editBtn";
    deleteBtn.className = "deleteBtn";

    todoInfo.textContent = Todos[index].todoDesc;
    editBtn.textContent = "Edit";
    deleteBtn.textContent = "Delete";
    if(Todos[index].isComplete)
    {
        checkBtn.style.backgroundColor = "lightgreen";
        todoInfo.style.textDecoration = "line-through";   
    }
    else
    {
        checkBtn.style.backgroundColor = "white";
        todoInfo.style.textDecoration = "none";
    }

    checkBtn.onclick = () =>
    {
        Todos[index].isComplete = !Todos[index].isComplete; // flipping values on click
        renderTodos();    
    }

    editBtn.onclick = () =>
    {
        editTodo(index);
    }

    deleteBtn.onclick = () =>
    {
        deleteTodo(index);
    }

    wholeTodo.appendChild(checkBtn);
    wholeTodo.appendChild(todoInfo);
    wholeTodo.appendChild(editBtn);
    wholeTodo.appendChild(deleteBtn);

    return wholeTodo;
}

// Function to delete a todo
function deleteTodo(index)
{
    Todos.splice(index, 1);
    renderTodos();
}


// function to edit a todo
function editTodo(index)
{
    let parent = document.querySelector(".todos").children[index];
    let elementToReplace = parent.children[1];
    let btnEl = parent.children[2];
    
    let inputEl = document.createElement("input");
    inputEl.className = "editInput";
    inputEl.type = "text";
    inputEl.value = elementToReplace.textContent;

    elementToReplace.replaceWith(inputEl);
    btnEl.textContent = "Save";

    btnEl.onclick = () =>
    {
        let newEl = document.createElement("div");
        newEl.className = "todoInfo";
        newEl.textContent = inputEl.value;
        btnEl.textContent = "Edit";

        Todos[index].todoDesc = inputEl.value;

        inputEl.replaceWith(newEl);
        btnEl.onclick = () =>
        {
            editTodo(index);
        }
    }
}


// function to render all todos
function renderTodos()
{

    if(Todos.length == 0)
    {
        document.querySelector(".progress").style.width = "0%";
    }
    let parent = document.querySelector(".todos");
    parent.innerHTML = "";
    // document.querySelector(".progress").style.width = "0%";

    let CompletedTodos = 0;
    for(let i = 0; i < Todos.length; i++)
    {
        if(Todos[i].isComplete)
            CompletedTodos += 1;
        let completeComp = Component(i);
        parent.appendChild(completeComp);
    }

    let wid = Math.floor((CompletedTodos / Todos.length) * 100);
    let prog = document.querySelector(".progress");
    prog.style.width = `${wid}%`;
}

// function to add a todo
function AddTodo()
{
    const value = document.querySelector("input").value;
    if(value.trim() == "")
    {
        alert("Add something to Todo first");
    }
    else
    {
        Todos.push(
            {
                todoDesc : value,
                isComplete : false
            }
        )
        document.querySelector("input").value = "";
        renderTodos();
    }
}




// adding Special Hot key Enter to add todo

// Listen for Enter key on the input box
document.querySelector(".inputBar").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        AddTodo();
    }
});

