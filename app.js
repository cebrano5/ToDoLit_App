// Get elements from the DOM
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// Add task functionality
addBtn.addEventListener('click', function() {
    addTask();
});

// Optional: Press "Enter" to add a task
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Function to add a task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText) {
        const taskItem = document.createElement('li');
        taskItem.innerHTML = `
            <span class="task-text">${taskText}</span>
            <button class="complete-btn">Complete</button>
            <button class="delete-btn">Delete</button>
        `;

        // Mark task as complete
        taskItem.querySelector('.complete-btn').addEventListener('click', function() {
            taskItem.classList.toggle('complete');
        });

        // Delete task
        taskItem.querySelector('.delete-btn').addEventListener('click', function() {
            taskItem.remove();
        });

        // Append the task to the list
        taskList.appendChild(taskItem);

        // Clear input field
        taskInput.value = '';
    }
}