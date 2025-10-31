console.log("Hello, World!");

// local array to store to-do items
let toDoList = [];

function validateForm(todo, date) {
    if (todo.trim === "" || date === "") {
        return false;  // Validation failed
    }
    return true;  // Validation succeeded
}

function addToDo() {
    const toDoInput = document.getElementById("To-do-Input").value;
    const toDoDate = document.getElementById("To-do-Date").value;
    if (!validateForm(toDoInput, toDoDate)) {
        alert('from validation failed, please check your input')
    } else {
        // Add to local array
        toDoList.push({ task: toDoInput, dueDate: toDoDate });

        renderTodos();
    }
}

// Delete all to-dos
function deleteToDo() {
    document.getElementById('Clear-Tasks').addEventListener('click', function() {
        
        // Check if there are tasks to clear
        if (toDoList.length === 0) {
            alert('No tasks to clear.');
            return;
        }
        // Confirm before clearing
    if (confirm('Are you sure you want to clear all tasks?')) {
        toDoList = [];
        renderTodos();
}
});
}
// Filter to-dos by due date
function filterToDos() {
    const filterbtn = document.getElementById('Filter-due-date');
    const filtercontainer = document.getElementById('filter-container');
    filterbtn.addEventListener('click', function() {

        // Clear previous filter options
        filtercontainer.innerHTML = '';

        // Create filter options
        const filterinput = document.createElement('input');
        filterinput.type = 'date';
        filterinput.className = 'border p-2 rounded mr-2';

        // Function to apply filter
        const searchbtn = document.createElement('button');
        searchbtn.textContent = 'Search';
        searchbtn.className = 'bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition';

        // Append filter elements to the container
        filtercontainer.appendChild(filterinput);
        filtercontainer.appendChild(searchbtn);

        // Add event listener to search button
        searchbtn.addEventListener('click', () => {
            const selectedDate = filterinput.value;

            if (selectedDate === '') {
                alert('Please select a date to filter.');
            } else {
                // Filter the to-do list based on the selected date
                const filteredTodos = toDoList.filter(todo => todo.dueDate === selectedDate);
                renderFilteredTodos(filteredTodos);
            }
        });
    });
}

// Render filtered to-dos
function renderFilteredTodos(filteredTodos) {
    const todoList = document.getElementById('To-do-List');
    todoList.innerHTML = '';

    if (filteredTodos.length === 0) {
        todoList.innerHTML = '<li>No matching tasks found.</li>';
    } else {
        filteredTodos.forEach((toDo) => {
            const li = document.createElement('li');
            li.textContent = `${toDo.task} - ${toDo.dueDate}`;
            todoList.appendChild(li);
        });
    }
}

function renderTodos() {
    const todoList = document.getElementById('To-do-List');
    todoList.innerHTML = '';

    toDoList.forEach((toDo) => {
        const li = document.createElement('li');
        li.textContent = `${toDo.task} - ${toDo.dueDate}`;
        todoList.appendChild(li);
    });
}