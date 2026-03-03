let tasks = [];

function addTask() {

    let input = document.getElementById("taskInput");
    let message = document.getElementById("message");

    let text = input.value.trim();

    if (text === "") {
        message.innerText = "Please enter a task!";
        return;
    }

    message.innerText = "";

    tasks.push(text);
    input.value = "";

    displayTasks();
}

function displayTasks() {

    let list = document.getElementById("taskList");
    let total = document.getElementById("totalTasks");

    list.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {

        let li = document.createElement("li");
        li.innerText = tasks[i];

        // Complete Button
        let completeBtn = document.createElement("button");
        completeBtn.innerText = "Complete";
        completeBtn.onclick = function() {
            li.classList.toggle("completed");
        };

        // Delete Button
        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.onclick = function() {
            tasks.splice(i, 1);
            displayTasks();
        };

        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    }

    total.innerText = tasks.length;
}