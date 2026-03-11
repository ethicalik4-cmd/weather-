<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
    <script>
        <input id="taskInput" placeholder="Add task">
<button id="addBtn">Add</button>
<ul id="taskList"></ul>

<script>
const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', function(){
    let task = input.value;
    if(!task) return;

    let li = document.createElement('li');
    li.textContent = task;
    taskList.appendChild(li);

    let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));

    input.value = '';
});

// Load tasks from storage
window.addEventListener('load', function(){
    let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    tasks.forEach(task => {
        let li = document.createElement('li');
        li.textContent = task;
        taskList.appendChild(li);
    });
});

    </script>
</body>
</html>