//select HTML elements
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const message = document.getElementById("message");

//array to store tasks
let tasks = [];
let currentFilter = "all";

//object with a method
const taskManager = {
    addTask: function(text) {
        tasks.push({
            text: text,
            completed: false
        });
    }
};

//play a short sound
function playSound() {
    const audio = new AudioContext();
    const oscillator = audio.createOscillator();
    const volume = audio.createGain();

    oscillator.connect(volume);
    volume.connect(audio.destination);

    oscillator.frequency.value = 600;
    volume.gain.value = 0.05;

    oscillator.start();
    oscillator.stop(audio.currentTime + 0.1);
    oscillator.onended = () => audio.close();
}

//display tasks
function displayTasks() {
    taskList.innerHTML = "";

    //filter tasks
    const filteredTasks = tasks
        .map((task, index) => ({...task, index}))
        .filter(task => {
            switch (currentFilter) {
                case "active":
                    return !task.completed;
                case "completed":
                    return task.completed;
                default:
                    return true;
            }
        });

        //display each task
        filteredTasks.forEach(task => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        const span = document.createElement("span");
        span.textContent = task.text;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        if (task.completed) {
            span.classList.add("completed");
        }

        //mark task as completed or active
        checkbox.addEventListener("change", function() {
            tasks[task.index].completed = checkbox.checked;
            displayTasks();
        });

        //delete task
        deleteBtn.addEventListener("click", function() {
            tasks.splice(task.index, 1);
            displayTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });

    taskCount.textContent = "Total tasks: " + tasks.length;
}


//add a new task
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        message.textContent = "Please enter a task!";
        return;
    }

    taskManager.addTask(text);
    taskInput.value = "";
    message.textContent = "Task added successfully!";

    playSound();
    displayTasks();
}

//button click
document.getElementById("addBtn").addEventListener("click", addTask);

//keyboard event: enter to add a task
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

//Day/Night mode
document.getElementById("themeBtn").addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        this.textContent = "Day Mode";
    } else {
        this.textContent = "Night Mode";
    }
});

//filter buttons
document.querySelectorAll(".filterBtn").forEach(button => {
    button.addEventListener("click", function() {
        currentFilter = this.dataset.filter;
        displayTasks();
    });
});

//show current time
document.getElementById("timeBtn").addEventListener("click", function() {
    const now = new Date();
    document.getElementById("timeDisplay").textContent =
        now.toLocaleString();
});

//Read More button
document.getElementById("readMoreBtn").addEventListener("click", function() {
    const info = document.getElementById("extraInfo");
    info.classList.toggle("hidden");

    if (info.classList.contains("hidden")) {
        this.textContent = "Read More";
    } else {
        this.textContent = "Read Less";
    }
});

// Initial display
displayTasks();
